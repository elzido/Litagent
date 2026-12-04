"""Модульная система веб-интерфейса: каталог самостоятельных инструментов (в духе researchgold.org).

Модуль = папка внутри litagent/modules/ с manifest.json и index.html:
    manifest.json — id, title, description, category, features, icon, version;
    index.html    — самодостаточная страница инструмента (HTML+CSS+JS, без внешних зависимостей).

Чтобы добавить модуль, положите рядом новую папку — реестр подхватит её сам,
каталог в веб-интерфейсе (страница «Модули») обновится без правок кода.
"""
from .api import categories, get_module, list_modules, module_page

__all__ = ["categories", "get_module", "list_modules", "module_page"]
