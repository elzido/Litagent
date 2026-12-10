# Litagent — заметки для агентов

## Что это
Агент поиска и легального скачивания научных статей. Русский язык во всех текстах (CLI, help, README, UI).
Жёсткие ограничения: **ядро агента и CLI — только stdlib Python ≥ 3.11**; веб-бэкенд — FastAPI + uvicorn
(`requirements.txt`, единственные внешние зависимости); веб-UI — один файл
`litagent/webui.html`; сервер слушает 127.0.0.1; ключи/конфиг только локально (`litagent.toml`, в .gitignore).

## Команды
- Тесты: `python3 -m unittest discover -s tests` (офлайн, ~250 тестов, ~10 с, без skip; нужен `pip install -r requirements.txt`).
- Веб: `python3 -m litagent web` → http://127.0.0.1:8765.
- Развёртывание: `python app.py` / `uvicorn app:app -w 1` (env: LITAGENT_HOST/PORT/DATA_DIR/CONFIG),
  Dockerfile + docker-compose.yml (том /data), Procfile; инструкция — DEPLOY.md; живость — GET /health.
  Один воркер/реплика на каталог данных (задачи в памяти процесса).
- Справка: `python3 -m litagent help <тема>`; темы — в `litagent/helptext.py` (TOPICS).
- Тест `test_help` проверяет согласованность справки — при добавлении команды/темы правьте helptext.py и README вместе.

## Архитектура (ключевое)
- `litagent/agent.py` — оркестрация поиска/скачивания; каждый запуск пишет `runs/<ID>/run.json`,
  `results.csv` и `candidates.json` (ВСЕ найденные статьи после дедупликации — для выборочного скачивания).
- `litagent/cli.py` — команды manual/auto/check/notes/sites/preset/organize/clean/download/web/help.
  `download --run ID [--select N,M-K|--all]` — выборочная докачка из candidates.json; без --select/--all —
  интерактивный список (не-tty → SystemExit). Разбор номеров: `parse_selection`.
- `litagent/web/` — веб-бэкенд на FastAPI + uvicorn: `core.py` (вся логика API: WebApp, JobManager,
  конфиг, argv — перенесена из прежнего stdlib-сервера без изменений), `app.py` (роуты, формат ошибок
  `{"error": ...}`, статика), `server.py` (`serve()` для CLI). Фоновые задачи по одной; скачивание кандидатов —
  `POST /api/runs/<id>/download`. Модули: `GET /api/modules`, страницы `/modules/<id>` (защита путей, ID_RE).
  Публичные имена (`WebApp`, `ApiError`, `serve`, …) реэкспортируются из `litagent/web/__init__.py`.
- `litagent/modules/` — модульная система в стиле researchgold.org: реестр `api.py` сканирует папки,
  модуль = папка `<id>/` с `manifest.json` (id/title/description/category/features/icon/version) + `index.html`
  (самодостаточный HTML+CSS+JS, всё в браузере). Рубрики: prisma|search|quality|meta|tests|epi|assoc|desc|power|pval|plots|protocol|bio|other.
  Всего 76 модулей: скрининг title/abstract (screening_tool: RIS/.nbib/CSV, дедуп, ранжирование, i/m/e),
  PRISMA-диаграмма и дедуп ссылок, 9 инструментов качества (NOS, RoB 2, ROBINS-I/E, QUADAS-2, AMSTAR 2,
  GRADE, JBI, QUIPS), 50 статистических/мета-аналитических калькуляторов и SVG-графиков, протоколы
  (PICOS, PROSPERO, extraction template, synthesis matrix, PRISMA-ScR), поиск (конструктор, транслятор баз),
  прочее (генератор цитат ГОСТ/APA/Vancouver/BibTeX, биоинформатика). Инструменты researchgold.org
  интегрированы как функциональные аналоги по дампам Wayback Machine (сайт из среды недоступен).
  Математика новых модулей проверяется quickjs-смоуками (dev-only: /tmp/opencode/smoke + smoke_run.py, не в репо).
- `litagent/store.py` — библиотека: index.json, pdf/<источник>/, xml/, supp/, runs/.
- UI-навигация: Поиск, Библиотека, Запуски (в детали — таблица кандидатов с чекбоксами), Модули, Пресеты, Сайты, Конфиг.

## Правила работы
- Правки минимальные, стиль существующего кода; комментарии редкие, по-русски.
- Тесты офлайн: моки и loopback-серверы; сеть наружу из среды закрыта (живые API не проверять).
- Не коммитить: litagent.toml, custom_sites.json, presets.json, library/, .idea/, __pycache__ (все в .gitignore).
- researchgold.org напрямую недоступен из среды — использовались кэшированные дампы; новые модули
  делайте по образцу встроенных.
