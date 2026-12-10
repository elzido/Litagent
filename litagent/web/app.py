"""FastAPI-приложение: маршруты и JSON-контракт прежнего веб-интерфейса, один в один.

Вся логика эндпоинтов — в core.WebApp; здесь только HTTP-слой: роуты, разбор тела запроса,
формат ошибок {"error": ...}, статика (webui.html, страницы модулей, файлы библиотеки).
Эндпоинты синхронные: FastAPI выполняет их в пуле потоков, событийный цикл не блокируется.
"""
from __future__ import annotations

import json
import traceback
from pathlib import Path
from urllib.parse import quote

from fastapi import Depends, FastAPI, Request
from fastapi.responses import JSONResponse, Response
from starlette.exceptions import HTTPException as StarletteHTTPException

from .core import MAX_BODY, ApiError, WebApp

WEBUI_HTML = Path(__file__).resolve().parent.parent / "webui.html"
LANG_DIR = Path(__file__).resolve().parent.parent


class Utf8JsonResponse(JSONResponse):
    """JSON как у прежнего сервера: кириллица не экранируется, charset в Content-Type."""
    media_type = "application/json; charset=utf-8"

    def render(self, content) -> bytes:
        return json.dumps(content, ensure_ascii=False).encode("utf-8")


async def json_body(request: Request) -> dict:
    """Тело POST как раньше: пустое -> {}, не JSON -> 400, не объект -> 400, больше 2 МБ -> 413."""
    try:
        n = int(request.headers.get("content-length") or 0)
    except ValueError:
        n = 0
    if n > MAX_BODY:
        raise ApiError(413, "Слишком большой запрос.")
    raw = await request.body()
    if len(raw) > MAX_BODY:
        raise ApiError(413, "Слишком большой запрос.")
    if not raw:
        return {}
    try:
        data = json.loads(raw.decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        raise ApiError(400, "Тело запроса — не JSON.") from None
    if not isinstance(data, dict):
        raise ApiError(400, "Ожидается JSON-объект.")
    return data


def create_app(app: WebApp | None = None) -> FastAPI:
    """Приложение поверх готового WebApp (тесты подставляют свой cwd и конфиг)."""
    web = app if app is not None else WebApp()
    api = FastAPI(title="litagent", version="1.0",
                  description="Агент поиска и легального скачивания научных статей: веб-API.",
                  default_response_class=Utf8JsonResponse)
    api.state.web = web

    # --- ошибки: тот же формат {"error": ...} и те же коды, что у прежнего сервера
    @api.exception_handler(ApiError)
    async def api_error(request: Request, exc: ApiError):
        detail = exc.message
        try:                                   # ошибки валидации конфига приходят JSON-строкой
            detail = json.loads(exc.message)
        except (ValueError, TypeError):
            pass
        return Utf8JsonResponse({"error": detail}, status_code=exc.code)

    @api.exception_handler(StarletteHTTPException)
    async def http_error(request: Request, exc: StarletteHTTPException):
        msg = {404: "Нет такого адреса.", 405: "Метод не поддерживается."}.get(exc.status_code, str(exc.detail))
        return Utf8JsonResponse({"error": msg}, status_code=exc.status_code)

    @api.exception_handler(Exception)
    async def unhandled_error(request: Request, exc: Exception):
        traceback.print_exc()                  # одна ошибка не должна ронять сервер
        return Utf8JsonResponse({"error": f"{type(exc).__name__}: {exc}"}, status_code=500)

    @api.middleware("http")
    async def no_store(request: Request, call_next):
        response = await call_next(request)
        response.headers["Cache-Control"] = "no-store"
        return response

    # --- статика: главная страница, файлы библиотеки, страницы модулей
    @api.get("/", include_in_schema=False)
    @api.get("/index.html", include_in_schema=False)
    def index():
        return Response(WEBUI_HTML.read_bytes(), media_type="text/html; charset=utf-8")

    @api.get("/lang.js", include_in_schema=False)
    def lang_js():
        return Response((LANG_DIR / "lang.js").read_bytes(), media_type="application/javascript; charset=utf-8")

    @api.get("/lang-dict.js", include_in_schema=False)
    def lang_dict_js():
        return Response((LANG_DIR / "lang-dict.js").read_bytes(), media_type="application/javascript; charset=utf-8")

    @api.get("/files/{rel:path}", include_in_schema=False)
    def files(rel: str):
        ctype, data, name = web.get_file(rel)
        disp = f'inline; filename="{name}"' if name.isascii() else f"inline; filename*=UTF-8''{quote(name)}"
        return Response(data, media_type=ctype, headers={"Content-Disposition": disp})

    @api.get("/modules/{module_id}", include_in_schema=False)
    @api.get("/modules/{module_id}/", include_in_schema=False)
    def module_page(module_id: str, request: Request):
        page = web.get_module_page(module_id)
        if request.query_params.get("lang") == "en":       # EN: подключаем переводчик прямо на странице модуля
            page = page.replace(b"</body>", b'<script src="/lang-dict.js"></script><script src="/lang.js"></script></body>', 1)
        return Response(page, media_type="text/html; charset=utf-8")

    # --- служебное
    @api.get("/health", include_in_schema=False)
    def health():
        """Проверка живости для балансировщиков и хостингов."""
        return {"status": "ok"}

    # --- состояние и конфиг
    @api.get("/api/state")
    def state():
        return web.get_state()

    @api.get("/api/config")
    def config_get():
        return web.get_config()

    @api.post("/api/config")
    def config_post(data: dict = Depends(json_body)):
        return web.post_config(data)

    # --- поиск и проверка (фоновые задачи CLI)
    @api.post("/api/search")
    def search(data: dict = Depends(json_body)):
        return web.post_search(data)

    @api.post("/api/check")
    def check(data: dict = Depends(json_body)):
        return web.post_check()

    @api.get("/api/jobs")
    def jobs():
        return web.get_jobs()

    @api.get("/api/jobs/{jid}")
    def job(jid: str, since: str = "0"):
        try:
            n = int(since)
        except ValueError:
            n = 0
        return web.get_job(jid, n)

    @api.post("/api/jobs/{jid}/cancel")
    def cancel(jid: str, data: dict = Depends(json_body)):
        return web.post_cancel(jid)

    # --- библиотека
    @api.get("/api/library")
    def library(sort: str = "year"):
        return web.get_library(sort)

    @api.post("/api/library/tags")
    def tags(data: dict = Depends(json_body)):
        return web.post_tags(data)

    @api.post("/api/library/tags/auto")
    def tags_auto(data: dict = Depends(json_body)):
        return web.post_tags_auto(data)

    @api.post("/api/library/delete")
    def library_delete(data: dict = Depends(json_body)):
        return web.post_library_delete(data)

    @api.post("/api/library/citations")
    def citations(data: dict = Depends(json_body)):
        return web.post_citations(data)

    @api.post("/api/library/supplements/fetch")
    def supp_fetch(data: dict = Depends(json_body)):
        return web.post_supp_fetch(data)

    @api.post("/api/library/supplements/check")
    def supp_check(data: dict = Depends(json_body)):
        return web.post_supp_check(data)

    @api.post("/api/library/supplements/scan")
    def supp_scan(data: dict = Depends(json_body)):
        return web.post_supp_scan(data)

    @api.post("/api/library/supplements/url")
    def supp_url(data: dict = Depends(json_body)):
        return web.post_supp_url(data)

    @api.post("/api/library/supplements/delete")
    def supp_delete(data: dict = Depends(json_body)):
        return web.post_supp_delete(data)

    @api.post("/api/cache/clear")
    def cache_clear(data: dict = Depends(json_body)):
        return web.post_cache_clear()

    # --- запуски
    @api.get("/api/runs")
    def runs():
        return web.get_runs()

    @api.post("/api/runs/delete")
    def runs_delete(data: dict = Depends(json_body)):
        return web.post_runs_delete(data)

    @api.get("/api/runs/{run_id:path}")
    def run_detail(run_id: str):
        return web.get_run(run_id)

    @api.post("/api/runs/{run_id}/download")
    def run_download(run_id: str, data: dict = Depends(json_body)):
        return web.post_run_download(run_id, data)

    # --- модули (каталог инструментов)
    @api.get("/api/modules")
    def modules_get():
        return web.get_modules()

    # --- пресеты
    @api.get("/api/presets")
    def presets_get():
        return web.get_presets()

    @api.post("/api/presets")
    def preset_post(data: dict = Depends(json_body)):
        return web.post_preset(data)

    @api.delete("/api/presets/{name}")
    def preset_delete(name: str):
        return web.delete_preset(name)

    # --- свои сайты (probe/test объявлены раньше {name}, иначе роут их перехватит)
    @api.get("/api/sites")
    def sites_get():
        return web.get_sites()

    @api.post("/api/sites")
    def site_create(data: dict = Depends(json_body)):
        return web.post_site_create(data)

    @api.post("/api/sites/probe")
    def site_probe(data: dict = Depends(json_body)):
        return web.post_site_probe(data)

    @api.post("/api/sites/test")
    def site_test(data: dict = Depends(json_body)):
        return web.post_site_test(data)

    @api.post("/api/sites/{name}")
    def site_post(name: str, data: dict = Depends(json_body)):
        return web.post_site(name, data)

    @api.delete("/api/sites/{name}")
    def site_delete(name: str):
        return web.delete_site(name)

    return api
