"""Оркестратор: поиск по источникам -> дедупликация -> ранжирование -> скачивание -> отчёты."""
from __future__ import annotations

import dataclasses
from concurrent.futures import FIRST_COMPLETED, ThreadPoolExecutor, wait
import datetime
import json
import threading
from pathlib import Path

from .customsites import DEFAULT_FILE, CustomSource, SiteRegistry
from .http import Blocked, HttpError, PoliteClient
from .models import Record, SearchSpec, dedupe
from .policy import Policy
from .resolve import Downloader
from .sources import Ctx, make_sources
from .store import Library


class Agent:
    def __init__(self, cfg: dict, log=print, policy: Policy | None = None):
        self.cfg, self.log = cfg, log
        self.policy = policy or Policy()
        keys = cfg.get("keys", {})
        if keys.get("ncbi"):
            self.policy.intervals["eutils.ncbi.nlm.nih.gov"] = 0.11     # 10 запр./с с ключом
        self.lib = Library(cfg.get("out", "library"), by_source=bool(cfg.get("folders_by_source", True)))
        self.lib.purge_parts()                          # обрывки .part от прошлых прерванных запусков — не статьи
        ua = f"{cfg.get('tool', 'litagent')}/1.0 (mailto:{cfg.get('email') or 'unknown'})"
        self.client = PoliteClient(self.policy, ua, cache_dir=self.lib.cache_dir,
                                   cache_ttl=int(cfg.get("cache_ttl", 86400)), log=log,
                                   download_timeout=int(cfg.get("download_timeout", 25)),
                                   download_retries=int(cfg.get("download_retries", 2)))
        self.workers = max(1, int(cfg.get("download_workers", 10)))
        self.auto_tags = bool(cfg.get("auto_tags", False))   # теги по ключевым словам при скачивании
        self.auto_supp_check = bool(cfg.get("auto_supp_check", True))   # сам определять наличие доп. материалов
        self.params: dict = {}                               # параметры запуска (в runs/<id>/run.json с самого начала)
        self.run_started = False                             # begin_run вызван — можно писать промежуточный run.json
        self.ctx = Ctx(self.client, cfg.get("email", ""), keys, cfg.get("tool", "litagent"), log,
                       pmc=bool(cfg.get("pubmed_pmc", True)))
        self.sources = make_sources(self.ctx)
        self.registry = SiteRegistry.load(cfg.get("custom_sites") or DEFAULT_FILE, log)
        self._attach_custom_sites()
        self.downloader = Downloader(self.ctx, self.lib, self.policy)
        self.started = datetime.datetime.now()
        self.run_id = self.started.strftime("%Y%m%d-%H%M%S")
        self.runlog: list[dict] = []
        self.found: list[Record] = []                        # все найденные статьи — candidates.json для выборочного скачивания

    # ------------------------------------------------------------ пользовательские сайты
    def _attach_custom_sites(self) -> None:
        """Подключает сайты из custom_sites.json: адаптер, пауза по хосту и описание для контекста LLM."""
        for site in self.registry.sites:
            if site.name in self.sources or site.name in self.policy.forbidden_sources:
                self.log(f"  [{site.name}] пользовательский сайт пропущен: имя занято встроенным или запрещённым источником")
                continue
            errs = site.validate(self.policy)
            if errs:
                self.log(f"  [{site.name}] пользовательский сайт пропущен: {errs[0]}")
                continue
            src = CustomSource(self.ctx, site)
            self.sources[site.name] = src
            self.policy.intervals[site.host] = max(self.policy.intervals.get(site.host, 0.0), float(site.min_interval))
            self.policy.sources_info[site.name] = src.llm_info()

    # ------------------------------------------------------------ поиск
    def check_sources(self, names: list[str]) -> list[str]:
        ok = []
        for n in names:
            if n in self.policy.forbidden_sources:
                self.log(f"  [{n}] недоступен: {self.policy.forbidden_sources[n]}")
            elif n not in self.sources:
                self.log(f"  [{n}] неизвестный источник; доступны: {', '.join(self.sources)}")
            else:
                ok.append(n)
        return ok

    def build_queries(self, specs: list[SearchSpec], names: list[str]) -> list[dict]:
        out = []
        for s in specs:
            for n in names:
                src = self.sources[n]
                q = {"spec": s.describe(), "source": n, "query": src.query_for(s)}
                if n == "pubmed" and self.ctx.pmc:
                    q["extra"] = "PMC (db=pmc): " + src.build_pmc_query(s)
                out.append(q)
        return out

    def search(self, specs: list[SearchSpec], names: list[str], limit: int) -> list[Record]:
        """Источники опрашиваются параллельно (у каждого свой хост); паузы и одно соединение на хост
        обеспечивает PoliteClient. runlog и записи собираются в исходном порядке (spec × source)."""
        tasks = [(spec, name) for spec in specs for name in names]
        if not tasks:
            return []
        disabled: dict[str, str] = {}
        lock = threading.Lock()

        def one(spec: SearchSpec, name: str):
            with lock:
                if name in disabled:
                    return None
            src = self.sources[name]
            ok, why = src.available()
            if not ok:
                with lock:
                    disabled[name] = why
                self.log(f"  [{name}] пропуск: {why}")
                return {"source": name, "skipped": why}, []
            entry = {"source": name, "spec": spec.describe()}
            kept: list[Record] = []
            try:
                try:
                    recs, info = src.search(spec, limit)
                except HttpError as e:
                    if not spec.raw.get(name):
                        raise
                    self.log(f"  [{name}] сырой запрос не сработал ({str(e)[:80]}), повтор со стандартным")
                    spec2 = dataclasses.replace(spec, raw={k: v for k, v in spec.raw.items() if k != name})
                    recs, info = src.search(spec2, limit)
                    info["raw_failed"] = str(e)[:200]
            except Blocked as e:
                with lock:
                    disabled[name] = str(e)
                entry["error"] = str(e)
                self.log(f"  [{name}] СТОП: {e}")
            except Exception as e:  # noqa: BLE001 — один источник не должен валить весь запуск
                entry["error"] = f"{type(e).__name__}: {e}"
                self.log(f"  [{name}] ошибка: {entry['error'][:160]}")
            else:
                for r in recs:
                    r.sources = [name]
                kept = [r for r in recs if spec.local_ok(r, strict=not src.boolean)]
                entry.update(info, fetched=len(recs), kept=len(kept))
                tr = f" | translation: {info['translation']}" if info.get("translation") else ""
                self.log(f"  [{name}] найдено {info.get('found')}, взято {len(recs)}, после фильтра {len(kept)}{tr}")
            return entry, kept

        with ThreadPoolExecutor(max_workers=min(len(tasks), 10), thread_name_prefix="src") as ex:
            results = list(ex.map(lambda t: one(*t), tasks))
        allrecs: list[Record] = []
        for res in results:
            if res is None:
                continue
            entry, kept = res
            self.runlog.append(entry)
            allrecs += kept
        self.update_run({"queries": self.runlog})    # запросы видны в отчёте даже при немедленном Ctrl+C
        return dedupe(allrecs)

    @staticmethod
    def rank(records: list[Record]) -> list[Record]:
        return sorted(records, key=lambda r: (-(r.score if r.score is not None else 5.0),
                                              -len(r.sources), -(r.cited_by or 0)))

    def track_found(self, records: list[Record]) -> list[Record]:
        """Запоминает найденные статьи для candidates.json и возвращает их в порядке релевантности.
        Дубли по ключам склеиваются — список один и тот же, что в таблице результатов."""
        merged = dedupe(self.found + list(records))
        self.found = self.rank(merged)
        return self.found

    # ------------------------------------------------------------ скачивание
    def begin_run(self, mode: str, specs: list[SearchSpec], params: dict) -> Path:
        """Заводит runs/<id>/run.json СРАЗУ: параметры запуска не должны теряться при Ctrl+C/отмене."""
        self.params = {**(params or {}), "mode": mode,
                       "specs": [dataclasses.asdict(s) for s in specs]}
        d = self.lib.root / "runs" / self.run_id
        d.mkdir(parents=True, exist_ok=True)
        self._write_run_meta({"status": "running"})
        self.run_started = True
        return d

    def update_run(self, extra: dict) -> None:
        if getattr(self, "run_started", False):
            self.params = {**(self.params or {}), **extra}
            self._write_run_meta({"status": "running"})

    def _write_run_meta(self, extra: dict) -> None:
        meta = {"run_id": self.run_id, "started": self.started.isoformat(timespec="seconds"),
                "http": self.client.stats, **(self.params or {}), **extra}
        p = self.lib.root / "runs" / self.run_id / "run.json"
        try:
            p.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
        except OSError:
            pass

    def note_progress(self, counts: dict) -> None:
        """Промежуточный сброс статистики в run.json (вызывается после каждой скачанной записи)."""
        self.params["downloads"] = dict(counts)
        self._write_run_meta({"status": "running"})

    def write_partial_report(self, mode: str, specs: list[SearchSpec], records: list[Record]) -> Path:
        """Отчёт прерванного запуска: параметры, запросы и всё, что уже скачано."""
        self.lib.purge_parts()
        self.lib.prune_empty()
        self.lib.save()
        self._write_run_meta({"status": "interrupted", "mode": mode, "queries": self.runlog,
                              "specs": [dataclasses.asdict(s) for s in specs],
                              "total_unique": len(records or [])})
        found = self.track_found(records or [])         # прерванный запуск тоже даёт список для выборочного скачивания
        if found:
            (self.lib.root / "runs" / self.run_id / "candidates.json").write_text(
                json.dumps([{"pk": r.primary_key(), **r.to_dict()} for r in found], ensure_ascii=False, indent=1),
                encoding="utf-8")
        return self.lib.root / "runs" / self.run_id

    def download(self, records: list[Record], max_downloads: int, oa_only: bool = False, pdf_only: bool = False,
                 supplements: bool = False) -> dict:
        """pdf_only: цель — max_downloads статей с ДЕЙСТВИТЕЛЬНО скачанным PDF. Записи без PDF получают status 'no_pdf'
        (или 'failed…'), XML не берётся. Сначала проверяются записи, у которых PDF вероятен (ссылка из источника, PMCID, is_oa).
        max_downloads <= 0: без потолка — качаем всех кандидатов.
        supplements: вместе со статьёй доставать доп. материалы (PMC/Europe PMC)."""
        counts = {"pdf": 0, "xml": 0, "exists": 0, "no_oa": 0, "no_pdf": 0, "failed": 0, "skipped": 0, "supp": 0}
        unlimited = max_downloads <= 0
        oa_only = oa_only or pdf_only
        if pdf_only:                                      # стабильно: внутри групп порядок по релевантности сохраняется
            likely = lambda r: 0 if (r.pdf_urls or r.pmcid or r.is_oa) else 1          # noqa: E731
            records = sorted(records, key=likely)
        cap = len(records) if unlimited else max_downloads * (10 if pdf_only else 4)  # без PDF отсеивается много — попыток нужно больше
        queue = iter(records)
        got = attempts = done_n = 0
        pending: dict = {}

        def next_record():
            for r in queue:
                if oa_only and r.is_oa is False:
                    r.status = "skip:not_oa"
                    counts["skipped"] += 1
                    continue
                return r
            return None

        # Скользящее окно: в работе не больше self.workers записей, и «успешные + в работе» не превышают max_downloads —
        # поэтому лишнего не скачивается. Паузы по хостам и одно соединение на хост обеспечивает PoliteClient.
        def collect(fut):
            nonlocal got, done_n
            r = pending.pop(fut)
            try:
                st = fut.result()
            except Exception as e:  # noqa: BLE001  — сбой одной статьи не должен ронять весь запуск
                st = f"failed: {type(e).__name__}: {str(e)[:60]}"
            r.status = st
            counts[st if st in counts else "failed"] += 1
            if self.run_started:
                self.note_progress(counts)            # отчёт доживёт до Ctrl+C: счётчики на диске после каждой записи
            if st in ("pdf", "xml", "exists"):
                got += 1
                self.lib.register(r)
                if self.auto_tags:
                    try:
                        self.lib.auto_tag(r)                     # теги из ключевых слов источника
                    except Exception:  # noqa: BLE001 — теги не должны ронять скачивание
                        pass
                self.lib.save()                       # индекс на диске после каждого успеха: прерывание ничего не теряет
                counts["supp"] += len(r.supp or [])
            done_n += 1
            self.log(f"  [{done_n}] {st[:60]:<12} {r.short()}")

        try:
            if self.ctx.pmc:                                      # один пакетный oa.fcgi вместо запроса на каждую статью
                pmcids = [r.pmcid for r in records if r.pmcid]
                if pmcids:
                    self.downloader.prefetch_pmc_oa(pmcids)
                    if self.auto_supp_check:                      # автопроверка наличия доп. материалов (Europe PMC, пакетно)
                        need = [r.pmcid for r in records if r.pmcid and r.has_supp is None]
                        if need:
                            flags = self.downloader.prefetch_supp_flags(need)
                            for r in records:
                                if r.pmcid and r.has_supp is None and r.pmcid in flags:
                                    r.has_supp = flags[r.pmcid]
            with ThreadPoolExecutor(max_workers=self.workers, thread_name_prefix="dl") as ex:
                def fill():
                    nonlocal attempts
                    while len(pending) < self.workers and attempts < cap and (unlimited or got + len(pending) < max_downloads):
                        r = next_record()
                        if r is None:
                            return
                        attempts += 1
                        pending[ex.submit(self.downloader.fetch, r, pdf_only, supplements)] = r
                fill()
                while pending:
                    finished, _ = wait(list(pending), return_when=FIRST_COMPLETED)
                    for fut in finished:               # учёт и запись в индекс — только в главном потоке
                        collect(fut)
                    fill()
        except KeyboardInterrupt:
            # with выше уже дождался воркеров (shutdown(wait=True)) — забираем всё, что успело скачаться
            for fut in [f for f in pending if f.done()]:
                collect(fut)
            raise
        return counts

    def download_until(self, records: list[Record], target: int, oa_only: bool = False, pdf_only: bool = True,
                       more=None, max_rounds: int = 5, supplements: bool = False) -> tuple[dict, list[Record]]:
        """Качает, пока не наберётся target статей (при pdf_only — именно PDF). target <= 0 — без цели: качаем всех кандидатов.
        Если кандидаты кончились, а цель не достигнута, вызывает more(round) -> list[Record] | None: следующую, более глубокую выдачу
        (новые записи фильтруются от уже проверенных). Останавливается, когда цель достигнута, more вернул пусто/None
        или исчерпаны max_rounds дополнительных раундов.
        Возвращает (суммарные счётчики, все предложенные записи: проверенные и нет)."""
        total = {"pdf": 0, "xml": 0, "exists": 0, "no_oa": 0, "no_pdf": 0, "failed": 0, "skipped": 0, "supp": 0}
        offered = list(records)
        seen = {k for r in offered for k in r.keys()}
        batch, rnd = list(records), 0
        unlimited = target <= 0
        while True:
            have = total["pdf"] + total["exists"] + (0 if pdf_only else total["xml"])
            if not unlimited and have >= target:
                break
            if batch:
                c = self.download(batch, 0 if unlimited else target - have, oa_only, pdf_only, supplements)
                for k, v in c.items():
                    total[k] += v
                have = total["pdf"] + total["exists"] + (0 if pdf_only else total["xml"])
                if not unlimited and have >= target:
                    break
            if more is None or rnd >= max_rounds:
                break
            rnd += 1
            self.log(("\nКачаю без потолка: углубляю поиск" if unlimited else f"\nНабрано {have} из {target}: углубляю поиск")
                     + f" (доп. раунд {rnd} из {max_rounds})…")
            fresh = more(rnd) or []
            self.track_found(fresh)
            batch = []
            for r in fresh:
                ks = r.keys() or [r.primary_key()]
                if any(k in seen for k in ks):
                    continue
                seen.update(ks)
                batch.append(r)
            self.log(f"  новых кандидатов: {len(batch)}")
            if not batch:
                self.log("  глубже источники ничего не дают — останавливаюсь.")
                break
            offered += batch
        return total, offered

    # ------------------------------------------------------------ итог
    def finish(self, mode: str, specs: list[SearchSpec], records: list[Record], extra: dict | None = None) -> Path:
        self.lib.purge_parts()                          # временные .part не должны оставаться после запуска
        self.lib.prune_empty()
        self.lib.save()
        meta = {"run_id": self.run_id, "started": self.started.isoformat(timespec="seconds"),
                "http": self.client.stats, **(self.params or {}), "status": "done",
                "mode": mode, "queries": self.runlog, "specs": [dataclasses.asdict(s) for s in specs],
                "total_unique": len(records), **(extra or {})}
        self.track_found(records)                       # pdf_only/--count могли отбросить записи — в кандидатах остаются все
        return self.lib.write_run(self.run_id, meta, records, self.found)
