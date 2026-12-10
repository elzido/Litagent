"""Веб-интерфейс litagent: FastAPI + uvicorn поверх логики core.WebApp.

Публичные имена прежнего модуля litagent.web сохранены: cli.py и тесты импортируют их отсюда.
Фронтенд — один файл litagent/webui.html, API-контракт не менялся.
"""
from .core import (LOOPBACK, MAX_BODY, RUN_ID_RE, ApiError, Job, JobManager, WebApp,
                   build_search_argv, dump_toml, validate_config, web_search_params)
from .app import create_app
from .server import serve

__all__ = ["LOOPBACK", "MAX_BODY", "RUN_ID_RE", "ApiError", "Job", "JobManager", "WebApp",
           "build_search_argv", "dump_toml", "validate_config", "web_search_params",
           "create_app", "serve"]
