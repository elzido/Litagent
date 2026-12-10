"""Точка входа для развёртывания сайта: uvicorn app:app, gunicorn или python app.py.

Настройки через переменные окружения (12-factor):
  LITAGENT_HOST      адрес сервера (по умолчанию 127.0.0.1 — только этот компьютер)
  LITAGENT_PORT      порт (по умолчанию 8765)
  LITAGENT_DATA_DIR  каталог данных: library/, litagent.toml, custom_sites.json, presets.json
                     (по умолчанию — текущий каталог)
  LITAGENT_CONFIG    путь к litagent.toml (по умолчанию <LITAGENT_DATA_DIR>/litagent.toml)

Ключи источников и LLM — переменные LITAGENT_EMAIL, NCBI_API_KEY, OPENALEX_API_KEY,
S2_API_KEY, CORE_API_KEY, GIGACHAT_CLIENT_ID/SECRET (см. README).

ВАЖНО: один процесс/воркер. Фоновые задачи (поиск/скачивание) живут в памяти процесса,
библиотека не рассчитана на параллельные запуски — несколько реплик на один каталог данных нельзя.
"""
from __future__ import annotations

import os

from litagent.web import WebApp, create_app

DATA_DIR = os.environ.get("LITAGENT_DATA_DIR") or os.getcwd()
CONFIG = os.environ.get("LITAGENT_CONFIG") or None

app = create_app(WebApp(config_path=CONFIG, cwd=DATA_DIR))

if __name__ == "__main__":
    import uvicorn

    host = os.environ.get("LITAGENT_HOST", "127.0.0.1")
    port = int(os.environ.get("LITAGENT_PORT", "8765"))
    uvicorn.run(app, host=host, port=port, log_level="info", ws="none")
