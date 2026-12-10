"""Запуск веб-сервера (uvicorn) — команда `python -m litagent web`.

По умолчанию слушает 127.0.0.1: конфиг и ключи не должны уходить в сеть.
"""
from __future__ import annotations

import threading
import webbrowser

from .app import create_app
from .core import LOOPBACK, WebApp


def serve(config_path: str | None = None, host: str = "127.0.0.1", port: int = 8765, open_browser: bool = True) -> None:
    import uvicorn

    app = WebApp(config_path)
    url = f"http://{'localhost' if host in LOOPBACK else host}:{port}"
    print(f"litagent web: {url}", flush=True)
    print(f"  конфиг: {app.config_path}" + ("" if app.config_path.exists() else "  (не найден — будет создан при сохранении)"), flush=True)
    print(f"  библиотека: {app.library_root()}", flush=True)
    if host not in LOOPBACK:
        print("  ⚠ сервер слушает не только localhost: конфиг и ключи будут доступны всем, кто может подключиться.", flush=True)
    print("  Остановить: Ctrl+C", flush=True)
    if open_browser:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    # ws="none": вебсокеты не используются, а их автозагрузка цепляет несовместимые системные пакеты
    server = uvicorn.Server(uvicorn.Config(create_app(app), host=host, port=port,
                                           log_level="warning", access_log=False, ws="none"))
    try:
        server.run()                           # тихий сервер: в консоли только наши строки и ошибки
    except KeyboardInterrupt:
        pass
    print("\nОстановлено.", flush=True)
