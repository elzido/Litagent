/* litagent i18n: словарь RU ↔ EN. Формат: «русский ↔ english», одна строка — одна запись.
   «{}» — плейсхолдер подставленного значения. Файлы: lang-dict.js + lang.js (подключены в webui и модулях). */
window.LITAGENT_DICT = `
litagent — веб-интерфейс ↔ litagent — web interface
Поиск ↔ Search
Библиотека ↔ Library
Запуски ↔ Runs
Модули ↔ Modules
Пресеты ↔ Presets
Сайты ↔ Sites
Конфиг ↔ Config
Сайт · локально ↔ site · local
Поиск и скачивание ↔ Search & download
Три шага: задайте запрос → агент найдёт статьи в научных базах → отметьте нужные и скачайте только их. Ручной режим — запросы задаёте вы. Авто — цель на естественном языке, план строит LLM. ↔ Three steps: submit a query → the agent finds papers in scholarly databases → tick the ones you need and download only those. Manual mode: you write the queries. Auto mode: describe the goal in plain language and the LLM builds the plan.
Режим ↔ Mode
Ручной ↔ Manual
Авто (LLM) ↔ Auto (LLM)
Авто-режим ↔ Auto mode
Темы ↔ Topics
Темы — по одной на строку ↔ Topics — one per line
Мини-язык: «;» или «,» — И, «|» — ИЛИ внутри группы, «-слово» — исключить. Многословные термины становятся фразами. ↔ Mini language: «;» or «,» — AND, «|» — OR within a group, «-word» — exclude. Multi-word terms become phrases.
Пресет ↔ Preset
— без пресета — ↔ — no preset —
Параметры пресета дополняются полями формы. ↔ Preset parameters are merged with the form fields.
Источники ↔ Sources
Все источники ↔ all sources
Источники по умолчанию ↔ Default sources
Встроенные источники и свои сайты из custom_sites.json. ↔ Built-in sources and your own sites from custom_sites.json.
Встроенные ↔ Built-in
Свои сайты ↔ Custom sites
Свои сайты не добавлены. ↔ No custom sites added yet.
Годы ↔ Years
Год от ↔ Year from
Год до ↔ Year to
напр. 2020 ↔ e.g. 2020
напр. 2026 ↔ e.g. 2026
Лимит на источник ↔ Limit per source
Лимит / источник ↔ Limit / source
Макс. скачиваний ↔ Max downloads
Скачать ровно N PDF ↔ Download exactly N PDFs
Скачать всё (без лимита) ↔ Download everything (no limit)
Скачать все найденные статьи без потолка (как --max-downloads 0) ↔ Download all found papers with no cap (like --max-downloads 0)
только найти (выбор вручную) ↔ find only (pick manually)
Только с PDF ↔ PDFs only
Только статьи с PDF ↔ Only papers with a PDF
Брать только статьи, у которых реально скачался PDF ↔ Keep only papers whose PDF was actually downloaded
Начать поиск ↔ Start search
Искать ↔ Search
Проверить источники и LLM ↔ Check sources and LLM
dry-run (без сети) ↔ dry-run (no network)
dry-run (план без поиска) ↔ dry-run (plan without search)
Дополнительно: категории arXiv, группы, исключения, сырые запросы ↔ More: arXiv categories, groups, exclusions, raw queries
Категории arXiv ↔ arXiv categories
Доп. OR-группы (по одной на строку) ↔ Extra OR-groups (one per line)
Исключить (по одному термину на строку) ↔ Exclude (one term per line)
Сырые запросы: ИСТОЧНИК=ЗАПРОС (по одному на строку) ↔ Raw queries: SOURCE=QUERY (one per line)
Сохранить как пресет (необязательно) ↔ Save as preset (optional)
Пометки и режим ↔ Notes and mode
Цель обычным языком ↔ Goal in plain language
Найти свежие статьи про CRISPR при серповидноклеточной анемии, только открытый доступ ↔ Find recent papers about CRISPR for sickle cell anemia, open access only
Файлы заметок — по одному на строку ↔ Notes files — one per line
.tex с аналитикой источников или .md/.txt со своими пометками — уходят в промпт модели. ↔ A .tex with source analytics or .md/.txt files with your notes — they go into the model prompt.
без LLM (эвристика) ↔ no LLM (heuristic)
Раундов уточнения ↔ Refinement rounds
Фильтр LLM ↔ LLM filter
Порог релевантности LLM (0–10) ↔ LLM relevance threshold (0–10)
Порог релевантности ↔ Relevance threshold
Раундов углубления (--count) ↔ Deepening rounds (--count)
Мин. результатов (не уточнять дальше) ↔ Min results (stop refining)
Мин. результатов ↔ Min results
Цель ↔ Goal
Запустить ↔ Run
бесплатные браузерные инструменты ↔ free browser tools
Задача ↔ Task
Лог ↔ Log
Готово ↔ done
идёт ↔ running
ошибка ↔ error
отменено ↔ cancelled
прерван ↔ interrupted
Отменить ↔ Cancel
Отменяю… скачанное сохранится на диске. ↔ Cancelling… already downloaded files will be kept on disk.
Результат ↔ Result
Открыть полный отчёт ↔ Open the full report
Найденные статьи — выборочное скачивание ↔ Found papers — selective download
Найдено {} статей — агент ничего не скачал сам. Отметьте галочками нужные и нажмите «Скачать выбранное»: файлы попадут в библиотеку. «PDF возможен» — у статьи есть открытая копия или ссылка на PDF; у остальных скачивание может не удаться. ↔ {} papers found — the agent downloaded nothing. Tick the ones you need and press "Download selected": the files go to the library. "PDF likely" means an open copy or a PDF link is known; others may fail to download.
Скачать выбранное ↔ Download selected
Скачивание запущено: {} статей ↔ Download started: {} papers
выбрать все ↔ select all
Снять отметки ↔ Clear ticks
Отметить все ↔ Select all
выбрать для удаления ↔ select for deletion
Пресеты поиска ↔ Search presets
Запуск фоновой задачи ↔ Background job started
Сводка запуска (CSV) ↔ Run summary (CSV)
Папка библиотеки ↔ Library folder
Уникальных записей ↔ unique records
уникальных записей ↔ unique records
Скачано ↔ Downloaded
уже есть ↔ already there
уже было ↔ already existed
нет PDF ↔ no PDF
PDF скачано ↔ PDFs downloaded
Доп. материалы ↔ Supplementary materials
доп. материалы ↔ supp. materials
доп. материалы: все ↔ supp. materials: all
доп. файлов ({} Б) ↔ {} supp. files ({} B)
доп. файлов ({} МБ) ↔ {} supp. files ({} MB)
доп. файлов ({}) ↔ {} supp. files
Сортировка списка статей ↔ Article list sorting
по названию (А→Я) ↔ by title (A→Z)
по цитированиям ↔ by citations
по оценке релевантности ↔ by relevance score
сначала новые ↔ newest first
сначала старые ↔ oldest first
Фильтр: название, автор, DOI, тег… ↔ Filter: title, author, DOI, tag…
Фильтр: название, автор, DOI… ↔ Filter: title, author, DOI…
Источник ↔ Source
Все ↔ All
Тег ↔ Tag
Показать все теги ↔ Show all tags
Показать все теги статьи ↔ Show all tags of the article
Показать ещё ↔ Show more
тег… ↔ tag…
добавить ↔ add
убрать тег ↔ remove tag
Авторы ↔ Authors
Год / дата ↔ Year / date
Журнал ↔ Journal
DOI ↔ DOI
Ссылка на PDF ↔ PDF link
Страница статьи ↔ Article page
Цитирования ↔ Citations
цитирования ↔ citations
Цитирований: {} ↔ Citations: {}
· цитирования неизвестны — нажмите «цитирования» ↔ · citations unknown — press "citations"
Загрузить число цитирований из OpenAlex для статей, где оно неизвестно (по DOI) ↔ Fetch citation counts from OpenAlex for articles where unknown (by DOI)
читаю… ↔ loading…
Очистить HTTP-кэш ↔ Clear HTTP cache
HTTP-кэш ↔ HTTP cache
Удалить выбранные ↔ Delete selected
Удалить статью ↔ delete article
Удаление необратимо ↔ Deletion is permanent
Открыть ↔ Open
↓ докачать доп. материалы ↔ ↓ download supp. materials
проверить наличие ↔ check availability
Проверить через Europe PMC, есть ли у статьи доп. материалы ↔ Check via Europe PMC whether the article has supplementary materials
Скачать доп. материалы автоматически (источник, PMC, Europe PMC) ↔ Download supplementary materials automatically (source, PMC, Europe PMC)
У статьи есть доп. материалы (не скачаны) ↔ The article has supplementary materials (not downloaded)
Наличие доп. материалов не проверялось ↔ Supplementary materials were not checked
Доп. материалы скачаны: {} ↔ Supp. materials downloaded: {}
Скачать файл доп. материалов по указанному URL ↔ Download a supp.-materials file from the given URL
URL файла доп. материалов (вручную) ↔ URL of a supp.-materials file (manual)
удалить файл ↔ delete file
⚙ авто ↔ ⚙ auto
⚙ Авто-теги немеченым ↔ ⚙ Auto-tag untagged
Проставить теги по ключевым словам статьи ↔ Assign tags from keywords for the article
Проставить теги по ключевым словам всем статьям без тегов ↔ Assign keyword tags to all articles without tags
Проставить скачанным статьям теги из keywords/заголовка (ручные не перетираются) ↔ Tag downloaded articles from their keywords/title (manual tags are not overwritten)
Авто-теги по ключевым словам ↔ Auto tags from keywords
Ключевые слова (для авто-тегов) ↔ Keywords (for auto tags)
Файлы на диске без записей в индексе — библиотека вернёт их при следующем обновлении (или кнопкой ниже) ↔ Files on disk without index entries — the library will return them on the next refresh (or via the button below)
вернуть в библиотеку ↔ return to library
Пока пусто. Запустите поиск — скачанные статьи появятся здесь. ↔ Empty for now. Start a search — downloaded articles will appear here.
Записей нет. ↔ No records.
Выбрано: {} ↔ Selected: {}
Удалено: {} ↔ Deleted: {}
Уникальные записи запуска ↔ Run's unique records
Запуски ещё не были… ↔ no runs yet…
Запусков ещё не было. ↔ There have been no runs yet.
Отчёты из runs/: запросы, ошибки, статистика и все найденные записи. ↔ Reports from runs/: queries, errors, statistics and all found records.
Найденные статьи ↔ Found papers
Найденные статьи — выборочное скачивание ↔ Found papers — selective download
Удалить все запуски ↔ Delete all runs
Удалить этот запуск ↔ Delete this run
удалить запуск ↔ delete run
удаляются только отчёты — статьи и индекс не затрагиваются ↔ only reports are deleted — articles and the index are untouched
Отчёт запуска ↔ Run report
Параметры ↔ Parameters
Параметры поиска ↔ Search parameters
Повторить этот поиск ↔ Repeat this search
Запросы к источникам ↔ Source queries
Запрос ↔ Query
Найдено / взято / после фильтра ↔ found / fetched / after filter
раундов ↔ rounds
Раунды плана ↔ Plan rounds
Раунд {} · эвристика ↔ Round {} · heuristic
Раунд {} · LLM ↔ Round {} · LLM
Ошибка ↔ Error
Ошибки ↔ Errors
Статистика HTTP ↔ HTTP statistics
HTTP-запросов ↔ HTTP requests
(повторов {}) ↔ ({} retries)
Потоков ↔ Threads
Потоков скачивания ↔ Download threads
Уникальных записей: {} ↔ Unique records: {}
Всего ↔ Total
Статус ↔ Status
Запись ↔ Record
Статья ↔ Article
№ ↔ #
Название ↔ Title
без названия ↔ untitled
Год ↔ Year
Тип ↔ Type
Файл ↔ File
Открытая копия или ссылка на PDF известна ↔ Open copy or PDF link is known
Открытая копия не найдена — скачивание может не удаться ↔ Open copy not found — download may fail
PDF возможен ↔ PDF likely
Скачать выбранное ↔ Download selected
Запуск был прерван (Ctrl+C / отмена) — сохранены параметры и то, что успело скачаться ↔ The run was interrupted (Ctrl+C / cancel) — parameters and whatever was downloaded are saved
Запуск завершился с ошибкой — подробности в консоли выше. ↔ The run finished with an error — details in the console above.
Каталог бесплатных браузерных инструментов для систематических обзоров. Работают прямо в браузере, ничего не отправляют на сервер — данные остаются на вашем компьютере. ↔ A catalog of free browser tools for systematic reviews. They run right in the browser and send nothing to a server — your data stays on your computer.
Инструменты исследователя: PRISMA-диаграммы, критерии PICOS, поисковые запросы, чеклисты. Работают прямо в браузере, ничего не отправляют на сервер — данные остаются на вашем компьютере. ↔ Researcher tools: PRISMA diagrams, PICOS criteria, search queries, checklists. They run right in the browser, send nothing to a server — data stays on your computer.
Найти модуль: prisma, picos, запрос… ↔ Find a module: prisma, picos, query…
модулей: {} ↔ modules: {}
Ничего не нашлось — измените запрос или категорию. ↔ Nothing found — change the query or category.
Открыть в новой вкладке ↗ ↔ Open in a new tab ↗
версия модуля ↔ module version
бесплатно ↔ free
Каталог модулей ↔ Module catalog
Как добавить свой модуль ↔ How to add your own module
Модуль — это папка внутри ↔ A module is a folder inside
с двумя файлами: ↔ with two files:
(сам инструмент: HTML+CSS+JS без внешних зависимостей). Положите папку рядом с существующими — каталог подхватит её сам, перезапуск сервера не нужен. ↔ (the tool itself: HTML+CSS+JS, no external dependencies). Put the folder next to the existing ones — the catalog picks it up automatically, no server restart needed.
Запрос из модуля ↔ Query from the module
Файл пресетов ↔ Presets file
Сохраните запрос из формы поиска (поле «Сохранить как пресет») ↔ Save a query from the search form (the "Save as preset" field)
Пресет удалён. ↔ Preset deleted.
Удалить пресет? ↔ Delete preset?
будет удалён из файла. ↔ will be deleted from the file.
Файл ↔ File
Темы из файла ↔ Topics from file
источников ↔ sources
своих ↔ custom
запрещённые политикой ↔ forbidden by policy
Свои сайты не добавлены. ↔ No custom sites have been added.
Новый сайт для поиска ↔ New site for search
+ Добавить сайт ↔ + Add site
Название статьи * ↔ Article title *
Короткое имя (для --sources) * ↔ Short name (for --sources) *
Название для людей ↔ Name for people
Что это за база и для каких тем (прочитает нейросеть) * ↔ What this database is and for which topics (the neural network will read it) *
Адрес поискового API * ↔ Search API URL *
Адрес API ↔ API URL
Параметр с поисковой строкой * ↔ Query string parameter *
Постоянные параметры ↔ Fixed parameters
Обёртка запроса (шаблон с {query}) ↔ Query wrapper (template with {query})
Синтаксис запроса ↔ Query syntax
булевы операторы ↔ boolean operators
простые слова ↔ plain words
Оператор «И» ↔ AND operator
Оператор «ИЛИ» ↔ OR operator
Оператор «НЕ» ↔ NOT operator
Кавычки для фраз ↔ Quotes for phrases
многословные термины в "…" ↔ multi-word terms in "…"
Фильтры и страницы ↔ Filters and pages
Параметр «год от» ↔ «Year from» parameter
Формат «год от» ↔ «Year from» format
Параметр «год до» ↔ «Year to» parameter
Формат «год до» ↔ «Year to» format
Значение OA ↔ OA value
Параметр «только OA» ↔ «OA only» parameter
Параметр лимита ↔ Limit parameter
Макс. записей за запрос ↔ Max records per request
Параметр страницы ↔ Page parameter
Старт страниц ↔ Page start
Префикс значения ↔ Value prefix
Ключи API ↔ API keys
Переменная окружения с ключом ↔ Environment variable with the key
Параметр для ключа ↔ Parameter for the key
API-ключ (если нужен) ↔ API key (if needed)
без ключа часто 429 ↔ without a key it often returns 429
Пауза между запросами, с ↔ Delay between requests, s
Разбор ответа ↔ Response parsing
Путь к списку статей ↔ Path to the article list
Путь к общему числу найденных ↔ Path to the total found count
Пример записи из ответа ↔ Sample record from the response
Через точку; [] — у каждого элемента списка (authors[].name) ↔ Dot-separated; [] — for each list item (authors[].name)
через точку; [] — у каждого элемента списка (authors[].name) ↔ dot-separated; [] — for each list item (authors[].name)
Доп. материалы (необязательно) ↔ Supplementary materials (optional)
Поле-признак «есть доп. материалы» ↔ «Has supp. materials» flag field
Поле со ссылками на файлы ↔ Field with file links
Шаблон ссылки на пакет ↔ Package link template
Поле с id для шаблона ↔ Field with id for the template
{id} — поле ниже, {doi} — DOI статьи ↔ {id} — the field below, {doi} — the article DOI
список или строка с URL (zip/tgz распаковываются) ↔ a list or a string with URLs (zip/tgz are unpacked)
Особенности для нейросети: синтаксис, лимиты, подводные камни ↔ Notes for the neural net: syntax, limits, pitfalls
Использовать автоматически ↔ Use automatically
включать автоматически во все запуски ↔ include automatically in all runs
во всех запусках; иначе — только через --sources ↔ in all runs; otherwise — only via --sources
Пробный запрос и подсказки путей ↔ Test request and path suggestions
Делаю пробный запрос «machine learning»… ↔ Running a test query "machine learning"…
Проверить разбор записей ↔ Check record parsing
Проверяю запрос и разбор полей… ↔ Checking the query and field parsing…
Применить подсказки ↔ Apply suggestions
Подсказки применены — проверьте поля и сохраните. ↔ Suggestions applied — check the fields and save.
Список записей в ответе не найден — укажите пути вручную. ↔ The record list was not found in the response — set the paths manually.
Записей нет — проверьте путь к списку и поле названия. ↔ No records — check the list path and the title field.
Сохранить сайт ↔ Save site
Сайт добавлен. ↔ Site added.
Описание некорректно: ↔ The description is invalid:
исправьте ошибки: ↔ fix the errors:
Исправьте ошибки: ↔ Fix the errors:
данные не отправляются на сервер ↔ data is never sent to a server
Доступные базы: {} ↔ Available databases: {}
Пауза {} с · правка: ↔ delay {} s · edit:
пауза {} с · правка: ↔ delay {} s · edit:
из ↔ from
без ключа ↔ no key
ключ: $ ↔ key: $
Недоступные агенту (политика) ↔ Unavailable to the agent (policy)
Открытая база препринтов по биомедицине; поиск по названиям и аннотациям ↔ Open biomedical preprint database; search by titles and abstracts
Контактный e-mail ↔ Contact e-mail
Обязателен для реальных запросов: User-Agent, Crossref mailto, Unpaywall, NCBI. ↔ Required for real requests: User-Agent, Crossref mailto, Unpaywall, NCBI.
Не задан контактный e-mail — реальные запросы не отправятся. Укажите его в ↔ No contact e-mail set — real requests won't be sent. Set it in
конфиге ↔ the config
Все бесплатные. OpenAlex и CORE без ключа пропускаются. Переменные окружения перекрывают файл. ↔ All free. OpenAlex and CORE are skipped without a key. Environment variables override the file.
Ключи API ↔ API keys
обязателен для OpenAlex ↔ required for OpenAlex
обязателен для CORE ↔ required for CORE
GigaChat: готовый ключ (запасной) ↔ GigaChat: ready-made key (fallback)
Base64-ключ агент соберёт сам ↔ The agent assembles the Base64 key itself
из кабинета Sber Studio ↔ from the Sber Studio account
или переменная GIGACHAT_CREDENTIALS ↔ or the GIGACHAT_CREDENTIALS variable
LLM для авто-режима ↔ LLM for auto mode
Провайдер ↔ Provider
ollama (локально) ↔ ollama (local)
openai-совместимый ↔ OpenAI-compatible
gigachat (облако Сбера) ↔ gigachat (Sber cloud)
Адрес ↔ Address
Модель ↔ Model
Температура ↔ Temperature
Контекст (Ollama) ↔ Context (Ollama)
API-ключ (openai-совместимый) ↔ API key (OpenAI-compatible)
Сертификат Минцифры (PEM) ↔ Ministry of Digital Development certificate (PEM)
Скачивание ↔ Downloading
Попыток на файл ↔ Attempts per file
Таймаут файла, с ↔ File timeout, s
Записей на источник ↔ Records per source
Папки источников ↔ Source folders
Логика ↔ Logic
Режимы ↔ Modes
Веб-сервер ↔ Web server
Адрес сервера ↔ Server address
Порт ↔ Port
Открывать браузер ↔ Open browser
при запуске litagent web ↔ on starting litagent web
Сохранить конфиг ↔ Save config
Конфиг сохранён. ↔ Config saved.
Изменения адреса и порта применяются после перезапуска сервера. ↔ Address and port changes apply after a server restart.
Сохраняет litagent.toml целиком: ↔ Saves litagent.toml in full:
Сейчас действует значение из переменной окружения ↔ The environment variable value is currently in effect
перекрывается {} ↔ overridden by {}
переменная окружения ↔ environment variable
Сервер не отвечает: ↔ Server is not responding:
Скачивание запущено ↔ Download started
Готово: {} записей ↔ Done: {} records
PDF: {} ↔ PDFs: {}
Удалено запусков: {} ↔ Runs deleted: {}
Удалено статей: {} ↔ Articles deleted: {}
Файлов: {} ↔ Files: {}
Кэш очищен: {} файлов, {} МБ ↔ Cache cleared: {} files, {} MB
Скачивание из запуска {} ↔ Downloading from run {}
Все найденные статьи ↔ All found papers
Найдено {} статей ↔ {} papers found
Готово ↔ Done
Только с PDF ↔ PDFs only
Проверка запущена ↔ Check started
Пресет запущен ↔ Preset started
Параметры запуска подставлены в форму поиска ↔ Run parameters filled into the search form
Кэш и логи ↔ Cache and logs
Только файлы ↔ Files only
Удаление необратимо. Удалить {} статей вместе с файлами? ↔ Deletion is permanent. Delete {} articles together with files?
Удалить все запуски? Удалятся только отчёты, статьи и индекс останутся. ↔ Delete all runs? Only reports are deleted; articles and the index remain.
Понятно ↔ Got it
Отмена ↔ Cancel
Автопроверка доп. материалов ↔ Auto-check of supplementary materials
auto_supp_check — при скачивании определять наличие приложений (Europe PMC hasSuppl, пакетно) ↔ auto_supp_check — detect supplementary materials during download (Europe PMC hasSuppl, batched)
auto_tags — скачанным статьям проставлять теги из keywords/заголовка (ручные не перетираются) ↔ auto_tags — tag downloaded articles from keywords/title (manual tags are not overwritten)
supplements — качать приложения/данные в supp/ (PMC, Europe PMC) ↔ supplements — download attachments/data into supp/ (PMC, Europe PMC)
pdf_only — как --pdf-only, проверка скачиванием ↔ pdf_only — like --pdf-only, verified by downloading
pubmed_pmc — OA-PDF через официальный OA Web Service ↔ pubmed_pmc — OA-PDF via the official OA Web Service
folders_by_source — pdf/<источник>/ ↔ folders_by_source — pdf/<source>/
PubMed ищет и в PMC ↔ PubMed also searches PMC
10 запросов/с вместо 3 ↔ 10 req/s instead of 3
без ключа часто 429 ↔ often 429 without a key
127.0.0.1 — только этот компьютер ↔ 127.0.0.1 — this computer only
HTTP-кэш, с ↔ HTTP cache, s
Найдено записей ↔ Records found
Удалено дубликатов ↔ Duplicates removed
Найдено / дубли / отфильтровано ↔ found / duplicates / filtered
Найдено {} · дубликаты {} · отфильтровано {} ↔ found {} · duplicates {} · filtered {}
Пропускать статьи без открытой копии ↔ Skip papers without an open copy
Скачать также доп. материалы (приложения, данные, медиа) в supp/ ↔ Also download supplementary materials (attachments, data, media) into supp/
Вместе со статьёй скачать доп. материалы (приложения, данные) ↔ With the article, download supplementary materials (attachments, data)
Авто (LLM) ↔ Auto (LLM)
Значение OA ↔ OA value
Аннотация ↔ Abstract
Доп. материалы статей ↔ Article supplementary materials
Полный отчёт ↔ Full report
Скачивание заняло {} с ↔ Download took {} s
Уникальных записей: {} ↔ Unique records: {}
Страница: {} ↔ Page: {}
Проверка источников и LLM ↔ Checking sources and the LLM
Скачивание из запуска {}: все статьи ↔ Download from run {}: all papers
Скачивание из запуска {}: {} выбрано ↔ Download from run {}: {} selected
Свой сайт удалён. ↔ Custom site deleted.
Сайт обновлён. ↔ Site updated.
Файл не найден ↔ File not found
Сертификат не найден: {} ↔ Certificate not found: {}
Путь к списку в ответе (через точку) ↔ Path to the list in the response (dot-separated)
Число записей в ответе ↔ Number of records in the response
Позиция ↔ Position
Элемент ↔ Element
Значение ↔ Value
Свойства ↔ Properties
Найдено: {} ↔ Found: {}
Взято: {} ↔ Fetched: {}
После фильтра: {} ↔ After filter: {}
Оставлено {} из {} ↔ Kept {} of {}
Набрано {} из {} PDF ↔ Reached {} of {} PDFs
Список сохранён ↔ The list has been saved
Минимум 3 символа ↔ At least 3 characters
Лог пуст ↔ The log is empty
Статей: {} ↔ Articles: {}
Запусков: {} ↔ Runs: {}
Файлов: {} ↔ Files: {}
Размер: {} ↔ Size: {}
Тегов: {} ↔ Tags: {}
Обновлено: {} ↔ Updated: {}
Проверено: {} ↔ Checked: {}
Ожидайте… ↔ Please wait…
Выполняется {} ↔ {} in progress
Файл {} ↔ File {}
Готово: {} ↔ Done: {}
Нет данных ↔ No data
Данные загружаются… ↔ Loading data…
{} из {} ↔ {} of {}
— он записан в поле «Темы» ниже. Проверьте его и запустите поиск. ↔ — it is saved in the "Topics" field below. Check it and start the search.
…или URL файла вручную ↔ …or enter the file URL manually
в индексе ↔ indexed
без индекса ↔ not indexed
число записей в индексе ↔ number of indexed records
только OA ↔ OA only
только названия ↔ titles only
строго PDF ↔ strict PDF
строго все группы ↔ strictly all groups
без PMC ↔ no PMC
без папок источников ↔ no source folders
оценка {} ↔ score {}
смещение ↔ bias
пропуск ↔ skipped
один запрос ↔ one request
из конфига ↔ from config
выкл ↔ off
включён ↔ enabled
выключен ↔ disabled
имя ↔ name
описание ↔ description
страница ↔ page
номер страницы ↔ page number
вид имя=значение, через &amp; или запятую ↔ format name=value, separated by &amp; or commas
латиница в нижнем регистре, цифры и _, начинается с буквы ↔ lowercase latin, digits and _, starting with a letter
пусто = по умолчанию ↔ empty = default
пусто — фильтр локально ↔ empty — filter locally
сам ключ в файл не пишется ↔ the key itself is never written to the file
https (http — только localhost); адрес проверяется политикой ↔ https (http — localhost only); the URL is checked by policy
python -m litagent manual -q "тема" --save-preset имя --dry-run ↔ python -m litagent manual -q "topic" --save-preset name --dry-run
results / data.items / пусто — весь ответ ↔ results / data.items / empty — the whole response
Номер ↔ Number
Путь ↔ Path
Поле ↔ Field
Значение поля ↔ Field value
'; ↔ ';

Пример ↔ Example
Очистить ↔ Clear
Скачать CSV ↔ Download CSV
Экспорт CSV ↔ Export CSV
Экспорт CSV и SVG ↔ CSV & SVG export
Экспорт результатов в CSV ↔ Export results to CSV
Скачать SVG ↔ Download SVG
Скачать PNG ↔ Download PNG
Копировать ↔ Copy
Всё локально в браузере ↔ All local in the browser
Всё локально ↔ All local
Ничего не отправляется на сервер — все вычисления в браузере. ↔ Nothing is sent to a server — all computation happens in the browser.
Автосохранение ↔ Autosave
Сводная таблица ↔ Summary table
Сводная таблица и экспорт CSV ↔ Summary table and CSV export
Пример в один клик ↔ One-click example
Несколько исследований сразу ↔ Multiple studies at once
Исследование ↔ Study
Исследования ↔ Studies
Исследований: {} ↔ studies: {}
названия, год ↔ names, year
+ Добавить исследование ↔ + Add study
Удалить ↔ Delete
Название исследования (автор, год) ↔ Study name (author, year)
(без названия) ↔ (untitled)
Исследований пока нет. Нажмите «Добавить исследование» или «Пример». ↔ No studies yet. Press "Add study" or "Example".
Удалить все исследования? ↔ Delete all studies?
Итог ↔ Overall / result
Итог: {} ↔ Overall: {}
— не оценено — ↔ — not assessed —
Значение ↔ Value
Величина ↔ Magnitude
Группа ↔ Group
Среднее ↔ Mean
SD ↔ SD
Медиана ↔ Median
Доля ↔ Proportion
p-значение ↔ p-value
p двустороннее ↔ two-sided p
p одностороннее ↔ one-sided p
Уровень доверия ↔ Confidence level
Двусторонний ↔ Two-sided
Правый хвост ↔ Right tail
Левый хвост ↔ Left tail
Сырые данные ↔ Raw data
Импорт CSV ↔ Import CSV
Строки: название; эффект; SE ↔ Rows: name; effect; SE
Одна строка — одно исследование: ↔ One line per study:
Исследования: одна строка — одно ↔ Studies: one row per study
Вставьте исследования слева. ↔ Paste studies on the left.
Вставьте выборки слева. ↔ Paste samples on the left.
Вставьте группы слева — F-критерий появится здесь. ↔ Paste groups on the left — the F-test result appears here.
Вставьте данные слева — график появится здесь. ↔ Enter data on the left — the chart appears here.
Вставьте матрицу слева. ↔ Paste the matrix on the left.
Вставьте пары слева (минимум 3). ↔ Enter pairs on the left (at least 3).
Пропущено строк: {} ↔ Skipped lines: {}
Нужно минимум два исследования. ↔ At least two studies are required.
Нужно минимум две группы. ↔ At least two groups are required.
Нет данных для экспорта. ↔ No data to export.
Низкий ↔ Low
Умеренный ↔ Moderate
Серьёзный ↔ Serious
Критический ↔ Critical
Нет информации ↔ No information
Высокий ↔ High
Неясно ↔ Unclear
Неприменимо ↔ Not applicable
Да ↔ Yes
Нет ↔ No
Частично да ↔ Partially yes
Суждение по домену: ↔ Domain judgment:
Домен ↔ Domain
Риск смещения ↔ Risk of bias
применимость ↔ applicability
Пункт ↔ Item
Ответы ↔ Answers
Обоснование ↔ Justification
КРИТ ↔ CRITICAL
Результат появляется после заполнения всех пунктов. ↔ The result appears once all items are answered.
Итог появится после заполнения всех {} пунктов. ↔ The overall rating appears after all {} items are filled in.
Ссылка: ↔ Reference:
Инструменты не ставят диагноз и не заменяют статистика. ↔ These tools do not diagnose and do not replace a statistician.
Статистика для исследования ↔ Statistics for the study
Эффект ↔ Effect
Размер эффекта ↔ Effect size
Доверительный интервал ↔ Confidence interval
Отношение шансов ↔ Odds ratio
Относительный риск ↔ Relative risk
Чувствительность (Se) ↔ Sensitivity (Se)
Специфичность (Sp) ↔ Specificity (Sp)
Чувствительность ↔ Sensitivity
Специфичность ↔ Specificity
Число пациентов ↔ Number of patients
Мощность ↔ Power
Размер выборки ↔ Sample size
Дисперсия ↔ Variance
Стандартное отклонение ↔ Standard deviation
Стандартная ошибка ↔ Standard error
Корреляция ↔ Correlation
Ранги ↔ Ranks
Средний ранг ↔ Mean rank
Свобода ↔ Freedom
Статистика ↔ Statistic
Границы ↔ Bounds
Оценка ↔ Estimate
объяснённой дисперсии ↔ of explained variance
Таблица групп ↔ Group table
Формула ↔ Formula
Пояснение ↔ Explanation
Предупреждение ↔ Warning
Совет ↔ Tip
Примечание ↔ Note
Состояние ↔ Status
Всего строк ↔ Total rows
Строк: {} ↔ Rows: {}
Объектов: {} ↔ Objects: {}
Экспертов: {} ↔ Raters: {}
Наблюдений: {} ↔ Observations: {}
Переменные ↔ Variables
Выборки ↔ Samples
Значения ↔ Values
Метки ↔ Labels
Порог ↔ Threshold
Единицы ↔ Units
Гистограмма ↔ Histogram
Легенда ↔ Legend
Оси ↔ Axes
Подписи ↔ Labels

AMSTAR 2 (качество систематических обзоров) ↔ AMSTAR 2 (systematic review quality)
Критическая оценка систематических обзоров по AMSTAR 2: 16 пунктов (Да/Частично да/Нет, для 11, 12, 15 — «Нет мета-анализа»), 7 критических пунктов, авто-итог Высокое/Умеренное/Низкое/Критически низкое по критическим недостаткам и некритическим слабостям, несколько обзоров, сводная таблица и CSV. ↔ Critical appraisal of systematic reviews per AMSTAR 2: 16 items (Yes/Partially yes/No; for 11, 12, 15 also "No meta-analysis"), 7 critical items, automatic overall rating High/Moderate/Low/Critically low based on critical flaws and non-critical weaknesses, multiple reviews, summary table and CSV.
16 пунктов AMSTAR 2 ↔ 16 AMSTAR 2 items
7 критических пунктов отмечены ↔ 7 critical items marked
Да / Частично да / Нет / Нет мета-анализа ↔ Yes / Partially yes / No / No meta-analysis
Авто-итог по правилам AMSTAR 2 ↔ Automatic overall per AMSTAR 2 rules
Подсчёт недостатков и слабостей ↔ Flaw and weakness counting
Несколько обзоров сразу ↔ Multiple reviews at once
Однофакторный ANOVA ↔ One-way ANOVA
Сравнение средних трёх и более независимых групп по сводным данным (n, среднее, SD): F-критерий, p, размеры эффекта η² и ω², таблица групп и источник variation. ↔ Comparing means of three or more independent groups from summary data (n, mean, SD): F-statistic, p, effect sizes η² and ω², group and ANOVA-source table.
Ввод: название; n; среднее; SD ↔ Input: name; n; mean; SD
Таблица групп и SS ↔ Group and SS table
Байес-фактор из p-значения ↔ Bayes factor from a p-value
Нижняя граница байес-фактора Sellke–Bayarri–Berger по p-значению: BF01 и BF10, интерпретация по шкале Джеффриса, кривая BF01(p) и честная оговорка о границе. ↔ Sellke–Bayarri–Berger lower bound of the Bayes factor from a p-value: BF01 and BF10, Jeffreys-scale interpretation, BF01(p) curve and an honest caveat about the bound.
BF10 и интерпретация ↔ BF10 and interpretation
Шкала Джеффриса ↔ Jeffreys scale
SVG кривая BF01(p) ↔ BF01(p) SVG curve
Оговорка о нижней границе ↔ Lower-bound caveat
Биномиальное распределение ↔ Binomial distribution
Точные биномиальные вероятности P(X=k), P(X≤k), P(X≥k) для n испытаний и вероятности успеха p; среднее и SD; доверительный интервал Wilson для наблюдаемой доли. ↔ Exact binomial probabilities P(X=k), P(X≤k), P(X≥k) for n trials and success probability p; mean and SD; Wilson confidence interval for the observed proportion.
Среднее и SD ↔ Mean and SD
CI доли (Wilson) ↔ Proportion CI (Wilson)
Режим наблюдения x из n ↔ Observation mode: x of n
Пузырьковая диаграмма ↔ Bubble chart
Строит пузырьковую диаграмму по строкам «x; y; размер; метка»: радиус пропорционален корню из размера (масштаб настраивается), оси с делениями и сеткой, подписи точек, цвет по знаку y или единый, hover-подсказки. Экспорт CSV и SVG. Всё локально. ↔ Builds a bubble chart from "x; y; size; label" rows: radius proportional to sqrt(size) (scale adjustable), axes with ticks and grid, point labels, color by sign of y or uniform, hover tooltips. CSV and SVG export. All local.
Ввод: x; y; размер; метка ↔ Input: x; y; size; label
Радиус ∝ √размер, масштаб настраивается ↔ Radius ∝ √size, adjustable scale
Оси с делениями и сеткой ↔ Axes with ticks and grid
Цвет по знаку y или единый ↔ Color by sign of y or uniform
Подписи и hover-подсказки ↔ Labels and hover tooltips
Хи-квадрат Пирсона ↔ Pearson chi-square
Критерий χ² Пирсона для таблицы сопряжённости r×c и для согласия с ожидаемым распределением. Поправка Йейтса для 2×2, V Крамера, таблица ожидаемых частот, предупреждения при малых ожидаемых (<5 и <1). Экспорт CSV. ↔ Pearson χ² test for r×c contingency tables and goodness-of-fit against expected proportions. Yates correction for 2×2, Cramér's V, expected-count table, warnings for small expected counts (<5 and <1). CSV export.
Таблица сопряжённости r×c ↔ r×c contingency table
Режим согласия с ожидаемым ↔ Goodness-of-fit mode
Поправка Йейтса для 2×2 ↔ Yates correction for 2×2
V Крамера ↔ Cramér's V
Таблица ожидаемых частот ↔ Expected frequency table
Предупреждения о малых ожидаемых ↔ Small-expected warnings
Генератор библиографических ссылок ↔ Bibliography formatter
Оформление ссылки на статью по полям (авторы, название, журнал, год, том, выпуск, страницы, DOI) в форматах ГОСТ Р 7.0.5-2008, APA 7, Vancouver и BibTeX с копированием. ↔ Formats a journal-article reference from fields (authors, title, journal, year, volume, issue, pages, DOI) as GOST R 7.0.5-2008, APA 7, Vancouver and BibTeX, with copy buttons.
ГОСТ Р 7.0.5-2008 ↔ GOST R 7.0.5-2008
Vancouver (сокращение страниц) ↔ Vancouver (page truncation)
Копирование каждого формата ↔ Copy each format
Каппа Коэна (согласие экспертов) ↔ Cohen's kappa (rater agreement)
Согласие двух экспертов по матрице k×k: κ Коэна с ДИ и p, взвешенная κ (квадратичные веса) для порядковых шкал, интерпретация Landis–Koch. ↔ Agreement of two raters from a k×k matrix: Cohen's κ with CI and p, weighted κ (quadratic weights) for ordinal scales, Landis–Koch interpretation.
Матрица согласия k×k ↔ k×k agreement matrix
κ, ДИ, z, p ↔ κ, CI, z, p
Взвешенная κ (порядковые) ↔ Weighted κ (ordinal)
po и pe ↔ po and pe
Доверительные интервалы ↔ Confidence intervals
Доверительные интервалы для среднего (n, среднее, SD или SE; t-распределение) и для доли (x успехов из n): Wald, Wilson и точный Clopper–Pearson через обратную неполную бета-функцию. Уровни 90/95/99%. Формулы, предупреждения о малых выборках и крайних долях. Всё считается локально. ↔ Confidence intervals for a mean (n, mean, SD or SE; t-distribution) and for a proportion (x successes of n): Wald, Wilson and exact Clopper–Pearson via the inverse incomplete beta function. Levels 90/95/99%. Formulas, warnings for small samples and extreme proportions. All computed locally.
ДИ среднего на t-распределении (SD или SE) ↔ Mean CI on the t-distribution (SD or SE)
Доля: Wald, Wilson, Clopper–Pearson ↔ Proportion: Wald, Wilson, Clopper–Pearson
Уровни 90% / 95% / 99% ↔ Levels 90% / 95% / 99%
Точные границы CP через обратную ibeta ↔ Exact CP bounds via inverse ibeta
Корректная обработка x=0 и x=n ↔ Correct handling of x=0 and x=n
Предупреждения о малых n и крайних долях ↔ Warnings for small n and extreme proportions
Матрица корреляций ↔ Correlation matrix
Попарные корреляции Пирсона между переменными по матрице наблюдений: тепловая карта r (−1..1), опционально p-значения, экспорт матрицы в CSV. ↔ Pairwise Pearson correlations between variables from an observations matrix: r heatmap (−1..1), optional p-values, matrix export to CSV.
Матрица наблюдений × переменные ↔ Observations × variables matrix
Попарные r Пирсона ↔ Pairwise Pearson r
Тепловая карта SVG ↔ SVG heatmap
p-значения (опция) ↔ p-values (option)
Имена переменных ↔ Variable names
Альфа Кронбаха ↔ Cronbach's alpha
Внутренняя согласованность шкалы по матрице респондент×пункты: α Кронбаха, стандартизованная α, item-total корреляции и α без пункта, предупреждения о проблемных пунктах. ↔ Internal consistency of a scale from a respondent×item matrix: Cronbach's α, standardized α, item-total correlations and α-if-item-deleted, warnings for problematic items.
Матрица: строки=респонденты ↔ Matrix: rows = respondents
α и стандартизованная α ↔ α and standardized α
Item-total корреляции ↔ Item-total correlations
α без пункта ↔ α without item
Описательная статистика ↔ Descriptive statistics
Полная описательная статистика по сырым данным: n, сумма, среднее, медиана, min/max, квартили Q1/Q3 (тип 7), IQR, выборочные SD и дисперсия, SE, 95% ДИ среднего (t), асимметрия (adjusted Fisher–Pearson), эксцесс с поправкой, выбросы по 1.5·IQR, таблица частот. Экспорт в CSV. Всё считается локально. ↔ Full descriptive statistics of raw data: n, sum, mean, median, min/max, quartiles Q1/Q3 (type 7), IQR, sample SD and variance, SE, 95% CI of the mean (t), skewness (adjusted Fisher–Pearson), corrected kurtosis, 1.5·IQR outliers, frequency table. CSV export. Computed locally.
n, сумма, среднее, медиана, min/max ↔ n, sum, mean, median, min/max
Q1/Q3 (линейная интерполяция, тип 7), IQR ↔ Q1/Q3 (linear interpolation, type 7), IQR
Выборочные SD, дисперсия, SE ↔ Sample SD, variance, SE
95% ДИ среднего на t-распределении ↔ 95% mean CI on the t-distribution
Асимметрия и эксцесс с поправками ↔ Corrected skewness and kurtosis
Выбросы по правилу 1.5·IQR ↔ Outliers via the 1.5·IQR rule
Таблица частот (опционально), экспорт CSV ↔ Frequency table (optional), CSV export
Диагностическая точность теста ↔ Diagnostic test accuracy
По таблице TP/FP/FN/TN: чувствительность, специфичность, PPV, NPV, LR+, LR−, DOR, accuracy, F1 с 95% ДИ (Wilson для долей, Вульф для отношений правдоподобия). ↔ From a TP/FP/FN/TN table: sensitivity, specificity, PPV, NPV, LR+, LR−, DOR, accuracy, F1 with 95% CIs (Wilson for proportions, Woolf for likelihood ratios).
Se, Sp, PPV, NPV ↔ Se, Sp, PPV, NPV
Accuracy и F1 ↔ Accuracy and F1
95% ДИ (Wilson/Вульф) ↔ 95% CIs (Wilson/Woolf)
Распределение эффектов исследований ↔ Distribution of study effects
Распределение эффектов в мета-анализе: гистограмма, сводка (среднее, SD, медиана, IQR), объединённая оценка DL и 95% предсказательный интервал для нового исследования. ↔ Effect distribution across a meta-analysis: histogram, summary (mean, SD, median, IQR), DL pooled estimate and 95% prediction interval for a new study.
Гистограмма эффектов ↔ Effects histogram
Сводка распределения ↔ Distribution summary
DL pooled + τ² ↔ DL pooled + τ²
Предсказательный интервал ↔ Prediction interval
Трансляция ДНК → белок ↔ DNA → protein translation
Трансляция последовательности ДНК в белок по стандартной генетической таблице (все 64 кодона, стоп-кодоны '*'). Шесть рамок считывания: 3 прямых и 3 обратного комплемента, опция старта от первого ATG, подсветка стоп-кодонов, копирование. ↔ Translates a DNA sequence into protein using the standard genetic table (all 64 codons, stops as '*'). Six reading frames: 3 forward and 3 reverse-complement, optional start-at-first-ATG, stop-codon highlighting, copy buttons.
6 рамок: +1,+2,+3 и −1,−2,−3 (обратный комплемент) ↔ 6 frames: +1,+2,+3 and −1,−2,−3 (reverse complement)
Стандартная генетическая таблица: все 64 кодона ↔ Standard genetic table: all 64 codons
Стоп-кодоны '*' с подсветкой ↔ '*' stop codons highlighted
Опция «от первого ATG» в каждой рамке ↔ "First ATG" option per frame
Очистка FASTA, пробелов и регистра; РНК U→T ↔ Strips FASTA headers, spaces, case; RNA U→T
Копирование белка по каждой рамке ↔ Copy protein per frame
Точечный график эффектов (dot plot) ↔ Dot plot of study effects
Строит dot plot эффектов исследований с доверительными интервалами: горизонтальные точки с усами ДИ, линия нуля (или 1 для отношений), опциональный ромб суммарного эффекта, подписи исследований и шкала снизу. Экспорт CSV и SVG. Всё локально. ↔ Builds a dot plot of study effects with confidence intervals: horizontal points with CI whiskers, zero line (or 1 for ratios), optional pooled-effect diamond, study labels and a bottom axis. CSV and SVG export. All local.
Ввод: исследование; эффект; CI_lo; CI_hi ↔ Input: study; effect; CI_lo; CI_hi
Усы ДИ и линия нуля/единицы ↔ CI whiskers and zero/unit line
Ромб суммарного эффекта (опционально) ↔ Pooled-effect diamond (optional)
Подписи исследований и шкала снизу ↔ Study labels and bottom scale

Медиана/IQR → среднее/SD ↔ Median/IQR → mean/SD
Оценка среднего и стандартного отклонения из медианы, межквартильного размаха и/или диапазона по методам Wan et al. (2014), Luo et al. (2018) и Hozo et al. (2005). Проверка асимметрии подсказывает, когда пересчёт по нормальному распределению ненадёжен. Пакетный режим для нескольких групп, экспорт CSV. ↔ Estimates of the mean and SD from the median, IQR and/or range using Wan et al. (2014), Luo et al. (2018) and Hozo et al. (2005). A skewness check flags when the normal-based conversion is unreliable. Batch mode for several groups, CSV export.
Wan 2014, Luo 2018, Hozo 2005 ↔ Wan 2014, Luo 2018, Hozo 2005
Три сценария данных ↔ Three data scenarios
Проверка асимметрии ↔ Skewness check
Пакетный режим ↔ Batch mode
Вставка «как в статье» ↔ Paste "as printed in the paper"
Размер эффекта: Cohen's d / Hedges' g ↔ Effect size: Cohen's d / Hedges' g
Стандартизованная разность средних двух групп: Cohen's d с объединённым SD, Hedges' g с поправкой на малую выборку, SE(d) и 95% ДИ, Glass's Δ по SD контрольной группы. Ввод сводных данных (n/среднее/SD) или сырых данных. Интерпретация величины эффекта (0.2/0.5/0.8). Всё считается локально. ↔ Standardized mean difference between two groups: Cohen's d with pooled SD, Hedges' g with small-sample correction, SE(d) and 95% CI, Glass's Δ using control-group SD. Enter summary data (n/mean/SD) or raw values. Effect-size interpretation (0.2/0.5/0.8). Computed locally.
Cohen's d с pooled SD ↔ Cohen's d with pooled SD
Hedges' g: поправка J = 1 − 3/(4df − 1) ↔ Hedges' g: correction J = 1 − 3/(4df − 1)
SE(d) и 95% ДИ для d ↔ SE(d) and 95% CI for d
Glass's Δ по SD контрольной группы ↔ Glass's Δ from control SD
Ввод сводных статистик или сырых данных ↔ Summary statistics or raw data input
Интерпретация: 0.2 малый / 0.5 средний / 0.8 большой ↔ Interpretation: 0.2 small / 0.5 medium / 0.8 large
Конвертер размеров эффекта ↔ Effect-size converter
Перевод между Cohen's d, корреляцией r, отношением шансов OR, logOR и f² Коэна. Формулы для равных групп по умолчанию; поля n1/n2 включают поправку a=(n1+n2)²/(n1·n2) для неравных групп. Таблица всех эквивалентов с формулами. Всё считается локально. ↔ Converts between Cohen's d, correlation r, odds ratio OR, logOR and Cohen's f². Equal-group formulas by default; n1/n2 fields enable the a=(n1+n2)²/(n1·n2) correction for unequal groups. Table of all equivalents with formulas. Computed locally.
Переводы d ↔ r ↔ OR ↔ logOR ↔ f² ↔ Conversions d ↔ r ↔ OR ↔ logOR ↔ f²
Поправка на неравные n1/n2: a = (n1+n2)²/(n1·n2) ↔ Unequal n1/n2 correction: a = (n1+n2)²/(n1·n2)
Таблица всех эквивалентов и формулы ↔ Table of all equivalents and formulas
Конструктор формы извлечения данных ↔ Data-extraction form builder
Создание шаблона data extraction для систематического обзора: поля с типами (текст, число, дата, селект, да/нет), порядок, предпросмотр формы, экспорт CSV-шаблона и JSON-схемы, импорт JSON. ↔ Builds a data-extraction template for a systematic review: fields with types (text, number, date, select, yes/no), ordering, form preview, CSV-template and JSON-schema export, JSON import.
Поля: название, тип, опции ↔ Fields: name, type, options
Порядок стрелками ↔ Reorder with arrows
Предпросмотр формы ↔ Form preview
Экспорт CSV-шаблона ↔ CSV template export
Экспорт/импорт JSON ↔ JSON export/import
Номограмма Фагана ↔ Fagan nomogram
Пересчёт предтестовой вероятности в посттестовую через отношение правдоподобия (LR+ / LR− или Se/Sp): числовой результат по теореме Байеса и SVG-номограмма с линией через три шкалы. ↔ Converts pre-test probability to post-test via a likelihood ratio (LR+/LR− or Se/Sp): numeric result from Bayes' theorem and an SVG nomogram with a line across three scales.
Предтестовая вероятность + LR ↔ Pre-test probability + LR
LR из Se/Sp ↔ LR from Se/Sp
Посттестовая вероятность ↔ Post-test probability
SVG-номограмма Фагана ↔ Fagan SVG nomogram
Интерпретация сдвига ↔ Shift interpretation
FDR: Benjamini–Hochberg ↔ FDR: Benjamini–Hochberg
Поправка на множественные сравнения: q-значения Benjamini–Hochberg (и опция Benjamini–Yekutieli), число значимых при заданном α, таблица и график p против ранга с линией BH. ↔ Multiple-comparison correction: Benjamini–Hochberg q-values (with optional Benjamini–Yekutieli), count of significant results at a given α, table and p-vs-rank plot with the BH line.
Список p-значений ↔ List of p-values
q BH и BY ↔ BH and BY q-values
Значимые при α ↔ Significant at α
График p vs ранг ↔ p vs rank plot
Точный критерий Фишера ↔ Fisher's exact test
Точный критерий Фишера для таблицы 2×2: двустороннее p (сумма гипергеометрических вероятностей таблиц с P≤P наблюдаемой), односторонние левый/правый хвосты. Отношение шансов и CI95 по Вульффу; при нулях — поправка +0.5 с пометкой. Экспорт CSV. ↔ Fisher's exact test for 2×2 tables: two-sided p (sum of hypergeometric probabilities of tables with P ≤ observed), one-sided left/right tails. Odds ratio and Woolf CI95; zero cells get a +0.5 correction, flagged. CSV export.
Точное двустороннее p ↔ Exact two-sided p
Левый и правый односторонние p ↔ Left and right one-sided p
OR и CI95 (Вульф) ↔ OR and CI95 (Woolf)
Поправка +0.5 при нулях ↔ +0.5 correction for zero cells
Гипергеометрическое распределение ↔ Hypergeometric distribution
Генератор forest plot ↔ Forest plot generator
Публикационный forest plot из эффектов и доверительных интервалов исследований: фиксированная и случайная модели (DerSimonian–Laird и REML), уровни доверия 80–99%, подгруппы, гетерогенность Q, I², τ², предсказательный интервал, анализ чувствительности leave-one-out. Экспорт SVG/PNG и CSV, автоабзац «Методы». ↔ Publication-ready forest plot from study effects and confidence intervals: fixed and random models (DerSimonian–Laird and REML), confidence levels 80–99%, subgroups, heterogeneity Q, I², τ², prediction interval, leave-one-out sensitivity. SVG/PNG and CSV export, auto-generated Methods paragraph.
Фиксированная и случайная модели ↔ Fixed and random models
DL и REML для τ² ↔ DL and REML for τ²
Подгруппы и общий итог ↔ Subgroups and pooled result
Q, I², τ², предсказательный интервал ↔ Q, I², τ², prediction interval
Leave-one-out чувствительность ↔ Leave-one-out sensitivity
Экспорт SVG, PNG, CSV ↔ SVG, PNG, CSV export
Абзац «Методы» автоматически ↔ Automatic Methods paragraph
Воронкообразный график + тест Эггера ↔ Funnel plot + Egger's test
Диагностика публикационного смещения: funnel plot (эффект против SE, псевдо-95% область) и регрессионный тест Эггера (intercept, t, p) по стандартам мета-анализа. ↔ Publication-bias diagnostics: funnel plot (effect vs SE, pseudo-95% region) and Egger's regression test (intercept, t, p) per meta-analysis standards.
SVG funnel plot ↔ SVG funnel plot
Псевдо-95% область ↔ Pseudo-95% region
Тест Эггера (intercept, p) ↔ Egger's test (intercept, p)
Оговорка о мощности ↔ Power caveat
GC-состав последовательности ↔ Sequence GC content
GC% и AT%, длина и counts по основаниям для одной или нескольких последовательностей (FASTA). Скользящее окно GC% с настройкой окна и шага, SVG-график по позиции, таблица по последовательностям, CSV-экспорт. ↔ GC% and AT%, length and base counts for one or several sequences (FASTA). Sliding-window GC% with adjustable window/step, position-wise SVG plot, per-sequence table, CSV export.
FASTA: несколько последовательностей за раз ↔ FASTA: several sequences at once
GC%, AT%, длина и counts по основаниям ↔ GC%, AT%, length and base counts
Скользящее окно GC% (окно/шаг, по умолчанию 100/10) ↔ Sliding GC% window (window/step, default 100/10)
SVG-график GC% по позиции ↔ Position-wise GC% SVG plot
Таблица по всем последовательностям ↔ Table across all sequences
CSV-экспорт сводки и оконных значений ↔ CSV export of summary and window values
GRADE: уверенность в доказательствах ↔ GRADE: certainty of evidence
Оценка уверенности в доказательствах по GRADE для нескольких исходов: старт по дизайну (РКИ — 4, обсервационные — 2), 5 доменов понижения (−1/−2) и 3 домена повышения для обсервационных, критерии-подсказки, авто-итог с ограничением 1–4, таблица SoF и экспорт CSV. ↔ GRADE certainty assessment for several outcomes: starting point by design (RCT — 4, observational — 2), 5 downgrade domains (−1/−2) and 3 upgrade domains for observational studies, hint criteria, automatic 1–4 capped rating, SoF table and CSV export.
Несколько исходов сразу ↔ Multiple outcomes at once
Старт: РКИ 4, обсервационные 2 ↔ Start: RCT 4, observational 2
5 доменов понижения (−1/−2) ↔ 5 downgrade domains (−1/−2)
3 домена повышения для обсервационных ↔ 3 upgrade domains for observational
Критерии-подсказки по доменам ↔ Per-domain hint criteria
Итог 1–4: от Очень низкой до Высокой ↔ Rating 1–4: Very low to High
Таблица SoF и экспорт CSV ↔ SoF table and CSV export
Пример и сохранение в браузере ↔ Example and in-browser saving
Тепловая карта ↔ Heatmap
Строит тепловую карту матрицы значений (эффекты, экспрессия, корреляции): подписи строк и столбцов, дивергентная шкала синий–белый–красный, автоматический или ручной диапазон, значения в ячейках, легенда-градиент. Экспорт CSV и SVG. Всё локально. ↔ Renders a heatmap of a value matrix (effects, expression, correlations): row/column labels, blue–white–red diverging scale, automatic or manual range, in-cell values, gradient legend. CSV and SVG export. All local.
Матрица из textarea, разделители ; или таб ↔ Matrix from textarea, ; or tab separated
Подписи строк и столбцов (опционально) ↔ Row and column labels (optional)
Дивергентная шкала синий–белый–красный ↔ Diverging blue–white–red scale
Авто или ручной min/max шкалы ↔ Auto or manual min/max
Значения в ячейках (чекбокс) ↔ Values in cells (checkbox)
Легенда-градиент, экспорт CSV и SVG ↔ Gradient legend, CSV and SVG export
Внутриклассовая корреляция (ICC) ↔ Intraclass correlation (ICC)
Надёжность измерений/экспертов по матрице объекты×эксперты: ICC(1,1), ICC(2,1) (согласие, случайные эксперты), ICC(3,1) (консистентность, фиксированные эксперты), F-тесты и интерпретация. ↔ Measurement/rater reliability from an objects×raters matrix: ICC(1,1), ICC(2,1) (agreement, random raters), ICC(3,1) (consistency, fixed raters), F-tests and interpretation.
Матрица объекты × эксперты ↔ Objects × raters matrix
F-тесты и p ↔ F-tests and p
Интерпретация Koo–Li ↔ Koo–Li interpretation
Двухфакторный ANOVA ↔ Two-way ANOVA
Критерии включения/исключения ↔ Inclusion/exclusion criteria
Конструктор таблицы критериев отбора исследований по PICOS+: популяция, вмешательство, компаратор, исходы, дизайн и свои строки. Для каждой строки — критерий включения, критерий исключения и обоснование. Шаблоны-примеры, предпросмотр таблицы, экспорт текста для протокола и CSV. Всё считается локально. ↔ Builder of a PICOS+ eligibility table: population, intervention, comparator, outcomes, study design plus custom rows. Each row has an inclusion criterion, exclusion criterion and justification. Example templates, table preview, protocol-text and CSV export. All local.
Строки PICOS+ и произвольные критерии ↔ PICOS+ and custom rows
Включение, исключение и обоснование для каждой строки ↔ Inclusion, exclusion and justification per row
Шаблоны: терапевтический и диагностический обзоры ↔ Templates: therapeutic and diagnostic reviews
Предпросмотр таблицы критериев ↔ Criteria table preview
Экспорт текста для протокола и CSV ↔ Protocol text and CSV export
Автосохранение в localStorage ↔ Autosaves in localStorage
JBI: критическая оценка ↔ JBI: critical appraisal
Критическая оценка исследований по чеклистам JBI: РКИ (13 пунктов), когортные и случай-контроль (11), поперечные (8), серии случаев (10), качественные (10). Ответы Да/Нет/Неясно/Неприменимо, доля «Да» среди применимых, условная рекомендация (включить/обсудить/исключить), сводная таблица и CSV. ↔ Critical appraisal via JBI checklists: RCT (13 items), cohort and case-control (11), cross-sectional (8), case series (10), qualitative (10). Answers Yes/No/Unclear/Not applicable, share of Yes among applicable items, conditional recommendation (include/discuss/exclude), summary table and CSV.
6 типов исследований, официальные чеклисты JBI ↔ 6 study types, official JBI checklists
Ответы: Да / Нет / Неясно / Неприменимо ↔ Answers: Yes / No / Unclear / Not applicable
Доля «Да» от применимых пунктов ↔ Share of Yes among applicable items
Рекомендация с оговоркой о порогах JBI ↔ Recommendation with a note on JBI thresholds
Кривые Каплана–Майера ↔ Kaplan–Meier curves
Анализ выживаемости по данным время/статус/группа: KM-оценки с таблицей риска, ступенчатые кривые с засечками цензирования, медиана выживания, log-rank тест для двух групп. ↔ Survival analysis from time/status/group data: KM estimates with a risk table, step curves with censoring ticks, median survival, log-rank test for two groups.
Строки: время; статус; группа ↔ Rows: time; status; group
KM-таблица и кривые ↔ KM table and curves
Засечки цензирования ↔ Censoring ticks
Медиана выживания ↔ Median survival
Log-rank (2 группы) ↔ Log-rank (2 groups)
Критерий Краскела–Уоллиса ↔ Kruskal–Wallis test
Непараметрическое сравнение трёх и более независимых групп (аналог ANOVA без нормальности): H-статистика с поправкой на связи, df, p, ε², средние ранги групп. ↔ Nonparametric comparison of three or more independent groups (ANOVA alternative without normality): H statistic with tie correction, df, p, ε², mean ranks per group.
Сырые данные: строка = группа ↔ Raw data: one line per group
Поправка на связи (ties) ↔ Tie correction
H, df, p, ε² ↔ H, df, p, ε²
Средние ранги групп ↔ Mean ranks of groups
График L'Abbé ↔ L'Abbé plot
Строит график L'Abbé для бинарных исходов: риск в контроле против риска при вмешательстве, диагональ y=x, точки выше/ниже окрашены, размер пузыря пропорционален точности (1/SE², опция), подписи осей и hover-подсказки. Экспорт CSV и SVG. Всё локально. ↔ Builds an L'Abbé plot for binary outcomes: control risk vs treatment risk, y=x diagonal, above/below coloring, bubble size ∝ precision (1/SE², option), axis labels and tooltips. CSV and SVG export. All local.
Ввод: исследование; события_Т; n_Т; события_К; n_К ↔ Input: study; events_T; n_T; events_C; n_C
Диагональ y = x, цвет по положению точки ↔ y = x diagonal, color by point position
Размер пузыря ∝ 1/SE² (опция) ↔ Bubble size ∝ 1/SE² (option)
Оси «Риск в контроле» / «Риск при вмешательстве» ↔ "Control risk" / "Treatment risk" axes
Hover-подсказки с рисками и разностью ↔ Tooltips with risks and difference
Линейная регрессия (OLS) ↔ Linear regression (OLS)
Простая линейная регрессия по парным данным: наклон и отрезок с ДИ и p, R², остаточная SD, прогноз в точке x с ДИ среднего; диаграмма рассеяния с линией регрессии. ↔ Simple linear regression on paired data: slope and intercept with CI and p, R², residual SD, prediction at a given x with mean CI; scatter with the fitted line.
Парные данные x; y ↔ Paired data x; y
Наклон, отрезок, ДИ, p ↔ Slope, intercept, CI, p
R² и остаточная SD ↔ R² and residual SD
Прогноз в точке x ↔ Prediction at x
SVG scatter + линия ↔ SVG scatter + line
Log2 Fold Change ↔ Log2 Fold Change
Логарифмическое изменение экспрессии log2FC между двумя группами: по средним (с псевдосчётом), направление up/down, SE и 95% ДИ дельта-методом при наличии SD и n. ↔ Logarithmic expression change log2FC between two groups: from means (with pseudocount), up/down direction, SE and 95% CI via the delta method when SD and n are given.
log2FC и FC ↔ log2FC and FC
Псевдосчёт ↔ Pseudocount
up/down/regulation ↔ up/down regulation
SE и ДИ (дельта-метод) ↔ SE and CI (delta method)

Тест Манна–Уитни (U) ↔ Mann–Whitney U test
Непараметрическое сравнение двух независимых выборок по сырым данным. U1, U2, U, z с поправкой на связи, двустороннее и одностороннее p нормального приближения, опциональная поправка на непрерывность. Предупреждение при малых выборках (n<20). Экспорт CSV. ↔ Nonparametric comparison of two independent samples from raw data. U1, U2, U, z with tie correction, two-sided and one-sided normal-approximation p, optional continuity correction. Warning for small samples (n<20). CSV export.
Мантеля–Хензеля (стратифицированный OR) ↔ Mantel–Haenszel (stratified OR)
Объединённое отношение шансов и относительный риск по стратам (таблицы 2×2): OR_MH и RR_MH, ДИ Робинса–Бреслоу–Гринланд, χ² Мантеля–Хензеля с p, таблица страт. ↔ Pooled odds ratio and relative risk across strata (2×2 tables): OR_MH and RR_MH, Robins–Breslow–Greenland CI, Mantel–Haenszel χ² with p, stratified table.
Критерий МакНемара ↔ McNemar's test
Сравнение двух связанных (парных) выборок по бинарному исходу: точный биномиальный критерий МакНемара и χ² с поправкой Эдвардса по диссонантным парам b и c, отношение шансов b/c. ↔ Comparison of two related (paired) samples with a binary outcome: exact McNemar test and χ² with Edwards correction from discordant pairs b and c, odds ratio b/c.
NNT / NNH ↔ NNT / NNH
Число пациентов, которых нужно вылечить (NNT) или навредить (NNH): по рискам CER/EER или таблице 2×2, с 95% ДИ через ДИ разности рисков; знак и интерпретация. ↔ Number needed to treat (NNT) or to harm (NNH): from CER/EER risks or a 2×2 table, with 95% CI via the risk-difference CI; sign and interpretation.
Шкала Newcastle–Ottawa ↔ Newcastle–Ottawa Scale
Оценка методологического качества когортных и случай-контроль исследований по шкале Newcastle–Ottawa: звёзды по доменам «Отбор», «Сопоставимость», «Исход/Экспозиция», подсказки по официальным формулировкам, пороги Low/Moderate/High, сводная таблица и экспорт CSV. ↔ Methodological quality of cohort and case-control studies via the Newcastle–Ottawa Scale: stars across Selection, Comparability and Outcome/Exposure domains, hints with official wording, Low/Moderate/High thresholds, summary table and CSV export.
Отношение шансов (OR) ↔ Odds ratio (OR)
Расчёт отношения шансов по таблице 2×2: OR, lnOR, стандартная ошибка SE=√(1/a+1/b+1/c+1/d), 95% ДИ, z-статистика и двустороннее p. При нулевых ячейках — поправка Холдейна (+0.5) с пометкой. ↔ Odds ratio from a 2×2 table: OR, lnOR, standard error SE=√(1/a+1/b+1/c+1/d), 95% CI, z-statistic and two-sided p. Zero cells get Haldane's +0.5 correction, flagged.
P-curve анализ ↔ P-curve analysis
Проверка evidential value набора значимых p-значений: правый перекос (доля p<0.025 против 0.5, точный биномиальный тест), гистограмма p и интерпретация (свидетельство / плоская кривая). ↔ Evidential-value check of a set of significant p-values: right skew (share of p<0.025 vs 0.5, exact binomial test), p histogram and interpretation (evidential value / flat curve).
Список значимых p (0–0.05] ↔ List of significant p (0–0.05]
Биномиальный тест перекоса ↔ Binomial skew test
Интерпретация evidential value ↔ Evidential-value interpretation
Оговорка о селекции p ↔ p-hacking caveat
P-значение из статистики ↔ P-value from a statistic
Вычисляет p-значение по статистике z, t, χ² или F с заданными степенями свободы и хвостом (двусторонний/правый/левый). Для χ² и F всегда правый хвост. Показывает p, интерпретацию против нулевой гипотезы, формулу и таблицу p для всех хвостов (z/t). Всё считается локально. ↔ Computes the p-value from a z, t, χ² or F statistic with given degrees of freedom and tail (two-sided/right/left). χ² and F are always right-tailed. Shows p, interpretation against the null hypothesis, the formula and a table of tails (z/t). Computed locally.
P-значение → CI (Altman–Bland) ↔ P-value → CI (Altman–Bland)
Восстанавливает приблизительный доверительный интервал из оценки эффекта и двустороннего p-значения методом Altman–Bland: z_p=Φ⁻¹(1−p/2), SE=|оценка|/z_p, CI=оценка±z_CI·SE. Для отношений (OR/RR/HR) расчёт на лог-шкале с экспоненцированием границ. Уровни 95/99%. Всё считается локально. ↔ Recovers an approximate confidence interval from an effect estimate and a two-sided p-value using the Altman–Bland method: z_p=Φ⁻¹(1−p/2), SE=|estimate|/z_p, CI=estimate±z_CI·SE. For ratios (OR/RR/HR) the calculation runs on the log scale with exponentiated bounds. Levels 95/99%. Computed locally.
Метод Altman–Bland (BMJ 2011) ↔ Altman–Bland method (BMJ 2011)
Корреляция Пирсона и Спирмена ↔ Pearson & Spearman correlation
Коэффициент корреляции по парным данным: r Пирсона с t-тестом, p и ДИ через z-преобразование Фишера; переключатель на ранговую корреляцию Спирмена; диаграмма рассеяния с линией тренда. ↔ Correlation coefficient from paired data: Pearson r with t-test, p and CI via Fisher's z-transform; switch to Spearman's rank correlation; scatter with a trend line.
ДИ Фишера ↔ Fisher CI
Спирмен (ранги, ties) ↔ Spearman (ranks, ties)
Конструктор критериев PICOS ↔ PICOS criteria builder
Сформулируйте вопрос обзора по схеме PICOS (Population, Intervention, Comparison, Outcome, Study design): критерии включения и исключения собираются в готовую таблицу для протокола и превращаются в черновик поискового запроса. ↔ Formulate the review question in PICOS (Population, Intervention, Comparison, Outcome, Study design): inclusion and exclusion criteria assemble into a protocol-ready table and turn into a draft search query.
Таблица включения/исключения ↔ Inclusion/exclusion table
Черновик булева запроса ↔ Draft boolean query
Мощность теста (power analysis) ↔ Power analysis
Мощность двухвыборочного t-теста и корреляции при заданном n (нормальное приближение), подбор n под целевую мощность бисекцией, кривая мощность-vs-n. ↔ Power of the two-sample t-test and correlation for a given n (normal approximation), solving n for a target power by bisection, power-vs-n curve.
SVG кривая мощности ↔ Power curve (SVG)
Честная оговорка о приближении ↔ Honest approximation caveat
Температура отжига праймеров (Tm) ↔ Primer melting temperature (Tm)
Расчёт Tm праймеров двумя методами: правило Уоллеса (для ≤13 нт) и nearest-neighbor SantaLucia 1998 с инициацией по концам, солевой поправкой по Na+ и учётом концентрации праймера. Выдаёт ΔH, ΔS, GC%, длину; определяет самокомплементарность. ↔ Primer Tm by two methods: Wallace rule (≤13 nt) and SantaLucia 1998 nearest-neighbor with end initiation, Na+ salt correction and primer concentration. Outputs ΔH, ΔS, GC%, length; detects self-complementarity.
Генератор PRISMA-диаграммы ↔ PRISMA flow diagram generator
Диаграмма потока отбора исследований по PRISMA 2020: детализация по базам и регистрам, причины исключений, живой предпросмотр и экспорт PNG/SVG для рукописи. ↔ PRISMA 2020 study-flow diagram: per-database detail, exclusion reasons, live preview and PNG/SVG export for the manuscript.
Детализация по базам ↔ Per-database detail
Причины исключений ↔ Exclusion reasons
Живой предпросмотр ↔ Live preview
Импорт и шаблон CSV ↔ CSV import and template
Ссылка для соавторов ↔ Link for co-authors
Чеклист PRISMA-ScR ↔ PRISMA-ScR checklist
Интерактивный чеклист PRISMA-ScR для обзорных (scoping) обзоров: 20 обязательных пунктов и 2 дополнительных. Отмечайте выполнение, добавляйте заметки и номер раздела — прогресс считается сам, итог выгружается в CSV для приложения к рукописи. ↔ Interactive PRISMA-ScR checklist for scoping reviews: 20 required and 2 optional items. Mark completion, add notes and section numbers — progress is computed and the result exports to CSV for the manuscript appendix.
22 пункта PRISMA-ScR ↔ 22 PRISMA-ScR items
Прогресс выполнения ↔ Completion progress
Заметки к каждому пункту ↔ Notes per item
Мета-анализ долей (пулинг частот) ↔ Meta-analysis of proportions
Объединение частот/долей по исследованиям (x из n): логит-преобразование, фиксированные и случайные эффекты (DL), 95% ДИ, Q и I², таблица и forest-подобный график. ↔ Pooling proportions across studies (x of n): logit transform, fixed and random effects (DL), 95% CI, Q and I², table and forest-like plot.
Логит-преобразование ↔ Logit transform
FE и DL (RE) ↔ FE and DL (RE)
Forest-график долей ↔ Forest plot of proportions
Форматтер регистрации PROSPERO ↔ PROSPERO registration formatter
Подготовка текста регистрации систематического обзора в PROSPERO: все основные поля с подсказками, чеклист заполненности, структурированный текст для копирования и экспорт .txt. ↔ Prepares a PROSPERO registration text for a systematic review: all key fields with hints, completeness checklist, structured text for copying and .txt export.
Поля регистрации PROSPERO ↔ PROSPERO registration fields
Чеклист заполненности ↔ Completeness checklist
QUADAS-2 (диагностическая точность) ↔ QUADAS-2 (diagnostic accuracy)
Оценка риска смещений и применимости исследований диагностической точности по QUADAS-2: 4 домена, сигнальные вопросы Да/Нет/Неясно, авто-суждение по домену с возможностью переопределения, отдельная оценка применимости для первых трёх доменов, профиль вместо общего балла, сводная таблица и CSV. ↔ Risk-of-bias and applicability assessment of diagnostic-accuracy studies via QUADAS-2: 4 domains, Yes/No/Unclear signaling questions, automatic per-domain judgment with override, separate applicability for the first three domains, profile instead of a total score, summary table and CSV.
QUIPS: риск смещений в прогностических исследованиях ↔ QUIPS: bias in prognostic studies
Оценка риска смещений прогностических исследований по инструменту QUIPS: 6 доменов (участие, выбытие, измерение фактора и исхода, конфаундинг, анализ и отчётность), сигнальные вопросы в русском переводе, суждение по домену, итог = худший домен, сводная таблица и CSV. ↔ Risk-of-bias assessment of prognostic studies via QUIPS: 6 domains (participation, attrition, factor and outcome measurement, confounding, analysis & reporting), signaling questions, per-domain judgment, overall = worst domain, summary table and CSV.
Сигнальные вопросы — официальные формулировки ↔ Signaling questions — official wording
Итог = худший домен (как ROBINS) ↔ Overall = worst domain (as ROBINS)
Дедупликация ссылок ↔ Reference deduplication
Найдите и удалите дубликаты в списке литературы: вставьте CSV, RIS, BibTeX или строки «год; название; DOI». Совпадения по DOI и нормализованному названию, выбор какой экземпляр оставить, экспорт очищенного списка и отчёта. ↔ Find and remove duplicates in a reference list: paste CSV, RIS, BibTeX or "year; title; DOI" lines. Matches by DOI and normalized title, choose which copy to keep, export the cleaned list and a report.
Совпадения по DOI и названию ↔ DOI and title matching
Выбор экземпляра вручную ↔ Manual duplicate choice
Числа для PRISMA-диаграммы ↔ Numbers for the PRISMA diagram
Обратная комплементарность ДНК/РНК ↔ Reverse complement (DNA/RNA)
Комплемент, реверс и обратный комплемент последовательности ДНК/РНК. Авто-определение типа по U/T, очистка FASTA-заголовков и пробелов, поддержка IUPAC-кодов вырожденности, состав оснований, копирование результатов. ↔ Complement, reverse and reverse complement of a DNA/RNA sequence. Auto type detection via U/T, FASTA headers and whitespace stripped, IUPAC degeneracy codes, base composition, copy buttons.
Нормализация RNA-seq (CPM/TPM/FPKM) ↔ RNA-seq normalization (CPM/TPM/FPKM)
Нормализация матрицы counts RNA-seq (строки — гены, столбцы — образцы) методами CPM, TPM и FPKM. Колонка длины гена в kb (или общая длина), размеры библиотек, переключатель метода, таблица результатов и CSV-экспорт. ↔ Normalizes an RNA-seq count matrix (rows = genes, columns = samples) by CPM, TPM and FPKM. Gene-length column in kb (or a shared length), library sizes, method switch, results table and CSV export.
RoB 2: риск смещений в рандомизированных исследованиях ↔ RoB 2: bias in randomized trials
Оценка риска смещений РКИ по RoB 2: 5 доменов, сигнальные вопросы (Да/Вероятно да/Вероятно нет/Нет/Нет информации), авто-суждение домена по упрощённому официальному алгоритму с ручным переопределением, итог = худший домен, сводная таблица и CSV. ↔ Risk-of-bias assessment of RCTs via RoB 2: 5 domains, signaling questions (Yes/Probably yes/Probably no/No/No information), automatic domain judgment by a simplified official algorithm with manual override, overall = worst domain, summary table and CSV.
Авто-суждение по алгоритму инструмента ↔ Automatic judgment per the tool's algorithm
Ручное переопределение суждения домена ↔ Manual override of a domain judgment
Категория «Нет информации» ↔ "No information" category

ROBINS-E (нерандомизированные экспозиции) ↔ ROBINS-E (non-randomized exposures)
Оценка риска смещений нерандомизированных исследований экспозиций по ROBINS-E: 7 доменов с сигнальными вопросами-подсказками про экспозицию, суждение по домену (Низкий/Умеренный/Серьёзный/Критический/Нет информации), итог = худший домен, несколько исследований, сводная таблица и экспорт CSV. ↔ Risk-of-bias assessment of non-randomized exposure studies via ROBINS-E: 7 domains with exposure-focused signaling-question hints, per-domain judgment (Low/Moderate/Serious/Critical/No information), overall = worst domain, multiple studies, summary table and CSV export.
7 доменов ROBINS-E ↔ 7 ROBINS-E domains
Сигнальные вопросы про экспозицию ↔ Exposure-focused signaling questions
Суждение по домену селектором ↔ Per-domain judgment selector
Учёт «Нет информации» в итоге ↔ "No information" accounted in the overall
ROBINS-I (нерандомизированные вмешательства) ↔ ROBINS-I (non-randomized interventions)
Оценка риска смещений нерандомизированных исследований вмешательств по ROBINS-I: 7 доменов с сигнальными вопросами-подсказками, суждение по домену (Низкий/Умеренный/Серьёзный/Критический/Нет информации), итог = худший домен, несколько исследований, сводная таблица и экспорт CSV. ↔ Risk-of-bias assessment of non-randomized intervention studies via ROBINS-I: 7 domains with signaling-question hints, per-domain judgment (Low/Moderate/Serious/Critical/No information), overall = worst domain, multiple studies, summary table and CSV export.
7 доменов ROBINS-I ↔ 7 ROBINS-I domains
Сигнальные вопросы с подсказками ↔ Signaling questions with hints
Расчёт размера выборки ↔ Sample size calculator
Расчёт необходимого размера выборки для оценки среднего и доли (с поправкой на конечную популяцию), а также для сравнения двух средних и двух долей. Уровни доверия 90/95/99%, мощность 80/90%. Округление вверх, формулы и предупреждения. ↔ Required sample size for estimating a mean and a proportion (with finite-population correction), and for comparing two means or two proportions. Confidence levels 90/95/99%, power 80/90%. Ceiling rounding, formulas and warnings.
Скрининг исследований (title/abstract) ↔ Study screening (title/abstract)
Отбор исследований для систематического обзора: импорт RIS, PubMed .nbib/MEDLINE, CSV/TSV с автодедупликацией, критерии включения и сигналы исключения, ранжирование по релевантности, подсветка терминов, скрининг с клавиатуры (i/m/e), причины исключения, счётчики PRISMA 2020 и экспорт решений. Аналог Rayyan — всё локально в браузере. ↔ Screening studies for a systematic review: RIS, PubMed .nbib/MEDLINE, CSV/TSV import with auto-deduplication, inclusion criteria and exclusion signals, relevance ranking, term highlighting, keyboard screening (i/m/e), exclusion reasons, PRISMA 2020 counters and decisions export. A Rayyan alternative — all local in the browser.
Импорт RIS / .nbib / CSV / TSV ↔ Import RIS / .nbib / CSV / TSV
Автодедупликация по DOI и названию ↔ Auto-deduplication by DOI and title
Ранжирование по релевантности ↔ Relevance ranking
Подсветка терминов включения/исключения ↔ Inclusion/exclusion term highlighting
Скрининг с клавиатуры: i / m / e / u ↔ Keyboard screening: i / m / e / u
Причины исключения ↔ Exclusion reasons
Счётчики PRISMA 2020 ↔ PRISMA 2020 counters
Экспорт решений CSV и проекта JSON ↔ CSV decisions and JSON project export
SE ↔ SD ↔ CI ↔ дисперсия ↔ SE ↔ SD ↔ CI ↔ variance
Пересчёт мер разброса по n и одной известной величине: SD, SE, дисперсия или полуширина 95% ДИ (t-распределение). SE=SD/√n, var=SD², полуширина ДИ = t_crit(n−1)·SE; обратный пересчёт из ДИ. Показывает все величины, t-критическое и формулы. Всё считается локально. ↔ Converts spread measures given n and one known quantity: SD, SE, variance or 95% CI half-width (t-distribution). SE=SD/√n, var=SD², CI half-width = t_crit(n−1)·SE; inverse conversion from a CI. Shows all quantities, t-critical and formulas. Computed locally.
Конструктор поисковых запросов ↔ Search query builder
Соберите булев запрос из блоков синонимов: OR внутри блока, AND между блоками, NOT для исключений. Готовые строки для PubMed (с тегами полей и MeSH), Scopus, Web of Science, Cochrane и мини-языка litagent — с копированием в один клик. ↔ Build a boolean query from synonym blocks: OR inside a block, AND between blocks, NOT for exclusions. Ready strings for PubMed (field tags and MeSH), Scopus, Web of Science, Cochrane and the litagent mini-language — one-click copy.
5 синтаксисов баз ↔ 5 database syntaxes
Блоки синонимов (OR) ↔ Synonym blocks (OR)
Теги полей и MeSH для PubMed ↔ PubMed field tags and MeSH
Копирование и отправка в поиск litagent ↔ Copy and send to litagent search
Транслятор поисковых запросов между базами ↔ Query translator between databases
Перевод запроса из синтаксиса PubMed в Embase, Cochrane Library, Web of Science и Scopus: полевые теги ([tiab], [mh], [ti]…), фразы, скобки и операторы сохраняются; неподдерживаемые элементы помечаются. ↔ Translates a PubMed-syntax query into Embase, Cochrane Library, Web of Science and Scopus: field tags ([tiab], [mh], [ti]…), phrases, parentheses and operators are preserved; unsupported elements are flagged.
PubMed → Embase / Cochrane / WoS / Scopus ↔ PubMed → Embase / Cochrane / WoS / Scopus
Полевые теги и MeSH ↔ Field tags and MeSH
Фразы и скобки сохраняются ↔ Phrases and parentheses preserved
Предупреждения о потерях ↔ Loss warnings
Копирование результата ↔ Copy the result
Анализ чувствительности (leave-one-out) ↔ Sensitivity analysis (leave-one-out)
Устойчивость объединённого эффекта мета-анализа: пересчёт FE и DL при поочерёдном исключении каждого исследования, максимальное влияние, точечный график LOO-оценок. ↔ Robustness of a pooled meta-analysis effect: FE and DL recomputed while excluding each study in turn, maximum influence, dot plot of LOO estimates.
FE и DL на полном наборе ↔ FE and DL on the full set
Leave-one-out таблица ↔ Leave-one-out table
Максимально влияющее исследование ↔ Most influential study
SVG LOO-график ↔ LOO dot plot (SVG)
SROC-кривая (диагностические исследования) ↔ SROC curve (diagnostic studies)
Summary ROC для мета-анализа диагностической точности: Se/Sp по TP/FP/FN/TN, метод Moses–Littenberg (логит-регрессия D на S), SROC-кривая в ROC-пространстве, AUC, точки исследований. ↔ Summary ROC for diagnostic-accuracy meta-analysis: Se/Sp from TP/FP/FN/TN, Moses–Littenberg method (logit regression of D on S), SROC curve in ROC space, AUC, study points.
Se/Sp с поправкой 0.5 ↔ Se/Sp with 0.5 correction
Moses–Littenberg SROC ↔ Moses–Littenberg SROC
AUC трапециями ↔ AUC by trapezoids
SVG ROC-график ↔ ROC plot (SVG)
Подбор статистического теста ↔ Statistical test selector
Визард: тип данных, задача (сравнение/связь/предсказание), число групп, парность и нормальность → рекомендация теста с обоснованием, предпосылками и ссылкой на нужный модуль-калькулятор. ↔ Wizard: data type, task (comparison/association/prediction), number of groups, pairing and normality → a test recommendation with rationale, assumptions and a link to the matching calculator module.
5 вопросов о данных и задаче ↔ 5 questions about data and task
Рекомендация с обоснованием ↔ Recommendation with rationale
Ссылки на модули-калькуляторы ↔ Links to calculator modules
Предпосылки и оговорки ↔ Assumptions and caveats
Матрица синтеза доказательств ↔ Evidence synthesis matrix
Редактируемая сетка «исследования × характеристики» для нарративного синтеза: добавление строк и столбцов, импорт CSV, экспорт CSV/TSV, автосохранение в браузере. ↔ Editable "studies × characteristics" grid for narrative synthesis: add rows and columns, CSV import, CSV/TSV export, autosaves in the browser.
Сетка исследования × характеристики ↔ Studies × characteristics grid
Добавление строк/столбцов ↔ Add rows/columns
Экспорт CSV и TSV ↔ CSV and TSV export
t-тест для двух независимых выборок ↔ Two-sample t-test (independent)
Сравнение средних двух независимых групп: режимы Стьюдента (pooled) и Уэлча, оба результата сразу. Ввод сводных данных (n, среднее, SD) или сырых значений. Двустороннее и одностороннее p, разность средних с CI95, Cohen's d. Экспорт CSV. ↔ Comparison of means of two independent groups: Student (pooled) and Welch modes, both results at once. Enter summary data (n, mean, SD) or raw values. Two-sided and one-sided p, mean difference with CI95, Cohen's d. CSV export.
Режимы Стьюдента и Уэлча ↔ Student and Welch modes
Сводные данные или сырые выборки ↔ Summary data or raw samples
Двустороннее и одностороннее p ↔ Two-sided and one-sided p
Разность средних и CI95 ↔ Mean difference and CI95
Дисперсия, SD, SE ↔ Variance, SD, SE
Дисперсия и стандартное отклонение по сырым данным или сводке (n, среднее, SD): выборочная и генеральная, SE, ДИ среднего (t) и ДИ дисперсии (χ²). ↔ Variance and standard deviation from raw data or a summary (n, mean, SD): sample and population, SE, mean CI (t) and variance CI (χ²).
Выборочная/генеральная дисперсия ↔ Sample/population variance
ДИ среднего (t) ↔ Mean CI (t)
ДИ дисперсии (χ²) ↔ Variance CI (χ²)
Диаграмма Венна ↔ Venn diagram
Сравнивает 2 или 3 множества (списки исследований, генов, исходов): круги Венна с мощностями всех областей пересечения, раскрывающиеся списки элементов каждой области, экспорт CSV областей и SVG. Всё считается локально в браузере. ↔ Compares 2 or 3 sets (lists of studies, genes, outcomes): Venn circles with cardinalities of all intersection regions, expandable element lists per region, region CSV and SVG export. Computed locally in the browser.
2 или 3 множества, элементы по строкам/запятым ↔ 2 or 3 sets, elements per line/comma
Мощности всех областей пересечения ↔ Cardinalities of all regions
Списки элементов каждой области ↔ Element lists per region
Названия множеств настраиваются ↔ Set names are editable
Экспорт CSV областей и SVG ↔ Region CSV and SVG export
Вулканный график ↔ Volcano plot
Строит вулканный график по log2FC и p-значениям: настраиваемые пороги значимости (|log2FC| и p), раскраска вверх/вниз/незначимо, подписи топ-точек, hover-подсказки, оси, сетка и легенда. Экспорт CSV и SVG. Всё считается локально в браузере. ↔ Builds a volcano plot from log2FC and p-values: adjustable significance thresholds (|log2FC| and p), up/down/non-significant coloring, top-point labels, tooltips, axes, grid and legend. CSV and SVG export. Computed locally.
Ввод: метка; log2FC; p ↔ Input: label; log2FC; p
Настраиваемые пороги |log2FC| и p ↔ Adjustable |log2FC| and p thresholds
Цвета: up, down, незначимо ↔ Colors: up, down, not significant
Подписи топ-точек и hover-подсказки ↔ Top-point labels and tooltips
Оси, сетка, легенда ↔ Axes, grid, legend
Z-оценка и перцентили ↔ Z-score and percentiles
Стандартизация значений нормального распределения: z=(x−μ)/σ и перцентиль Φ(z)·100; обратный пересчёт перцентиля в x=μ+Φ⁻¹(p)·σ; таблица z-оценок для сырых данных (выборочные среднее и SD). Формулы и экспорт в CSV. Всё считается локально. ↔ Standardization on the normal distribution: z=(x−μ)/σ and percentile Φ(z)·100; inverse conversion of a percentile to x=μ+Φ⁻¹(p)·σ; z-score table for raw data (sample mean and SD). Formulas and CSV export. Computed locally.
x → z-оценка и перцентиль ↔ x → z-score and percentile
Перцентиль → x (обратная нормальная) ↔ Percentile → x (inverse normal)
Сырые данные → таблица z-оценок ↔ Raw data → z-score table

Очистить всё ↔ Clear all
Добавить обзор ↔ Add review
Добавить исход ↔ Add outcome
Добавить домен ↔ Add domain
Сигнальные вопросы ↔ Signaling questions
Обоснование (необязательно) ↔ Justification (optional)
Итоговая уверенность ↔ Overall certainty
Уверенность ↔ Certainty
Снизить ↔ Downgrade
Повысить ↔ Upgrade
Не снижать ↔ No downgrade
Сдвиг ↔ Shift
Разность ↔ Difference
Отношение ↔ Ratio
Риск ↔ Risk
Вероятность ↔ Probability
Испытуемые ↔ Subjects
Пациенты ↔ Patients
Выборка ↔ Sample
Совокупность ↔ Population
Генеральная ↔ Population
Выборочная ↔ Sample
Оценка среднего ↔ Mean estimate
Оценка доли ↔ Proportion estimate
Наблюдаемая доля ↔ Observed proportion
Успехов x ↔ Successes x
Из n ↔ of n
Значимость ↔ Significance
Незначимо ↔ Not significant
Значимый ↔ Significant
Кандидат ↔ Candidate
Рекомендация ↔ Recommendation
Открыть калькулятор → ↔ Open calculator →
Вопрос ↔ Question
Предпосылки ↔ Assumptions
Целевая мощность ↔ Target power
На группу ↔ per group
Пар ↔ pairs
Пары ↔ pairs
Объект ↔ object
Эксперт ↔ rater
Пункты ↔ items
Респонденты ↔ respondents
Раздел ↔ section
Дизайн ↔ Design
Экспозиция ↔ Exposure
Вмешательство ↔ Intervention
Компаратор ↔ Comparator
Исход ↔ Outcome
Популяция ↔ Population
Отбор ↔ Selection
Сопоставимость ↔ Comparability
Участие ↔ Participation
Выбытие ↔ Attrition
Конфаундинг ↔ Confounding
Отчётность ↔ Reporting
Анализ и отчётность ↔ Analysis and reporting
Поток и сроки ↔ Flow and timing
Индексный тест ↔ Index test
Референсный стандарт ↔ Reference standard
Отбор пациентов ↔ Patient selection
Приложимость ↔ Applicability
Применимость ↔ Applicability
Озабоченности ↔ Concerns
Профиль ↔ Profile
Ключевые слова ↔ Keywords
Ранг ↔ Rank
Точка ↔ point
Метка ↔ label
Серия ↔ series
Шкала ↔ scale
Ось ↔ axis
Легенда ↔ legend
Подпись ↔ caption
Раскрытие ↔ disclosure
Свернуть ↔ collapse
Развернуть ↔ expand
Ещё ↔ more
Границы 95% ↔ 95% bounds
Усы ↔ whiskers
Ромб ↔ diamond
Диагональ ↔ diagonal
Сетка ↔ grid
Зона ↔ zone
Кривая ↔ curve
Граница ↔ bound
Пересечение ↔ intersection
Область ↔ region
Множество ↔ set
Элемент ↔ element
Многословный ↔ multi-word
Однострочный ↔ single-line
Разделитель ↔ separator
Запятая ↔ comma
Точка с запятой ↔ semicolon
Табуляция ↔ tab
Перенос строки ↔ line break
Пропуск ↔ skip
Ошибка ввода ↔ input error
Не распознано ↔ not recognized
Проверьте формат ↔ check the format
Формат: ↔ Format:
Пример строки: ↔ Example line:
Подсказка ↔ Hint
Обозначения ↔ Notation
Единица: дни ↔ unit: days
Результат появится здесь ↔ the result will appear here
Заполните поля слева ↔ Fill in the fields on the left
Данные не отправляются на сервер ↔ No data is sent to a server

← Каталог модулей ↔ ← Module catalog
перцентиль ↔ percentile
Хвост ↔ Tail
Удалить строку ↔ Remove row
Удалено по другим причинам ↔ Removed for other reasons
Среднее m₁ ↔ Mean m₁
Средное m₂ ↔ Mean m₂
Размер выборки (n) ↔ Sample size (n)
— не отвечено — ↔ — unanswered —
длина, нт ↔ length, nt
исследований: ↔ studies:
Экспорт CSV включает суждения по всем доменам и примечания — приложите его к материалам обзора. ↔ The CSV export includes all domain judgments and notes — attach it to the review materials.
Экспорт CSV включает ответы по каждому пункту — приложите его к материалам обзора. ↔ The CSV export includes per-item answers — attach it to the review materials.
Группа 1 ↔ Group 1
Группа 2 ↔ Group 2
n группы ↔ group n
SD группы ↔ group SD
Статистика (z/t/χ²/F) ↔ Statistic (z/t/χ²/F)
Тип статистики ↔ Statistic type
Степени свободы ↔ Degrees of freedom
df1 ↔ df1
df между ↔ between df
df внутри ↔ within df
Ожидаемое ↔ Expected
Наблюдаемое ↔ Observed
Наблюдений ↔ observations
Проценты ↔ percents
Звёзды ↔ stars
Домены ↔ domains
Вопросы ↔ questions
Состояние домена ↔ domain status
Итоговый балл ↔ total score
Балл ↔ score
Вес ↔ weight
Основной исход ↔ Primary outcome
Понижение ↔ Downgrade
Повышение ↔ Upgrade
Уровень ↔ level
Класс ↔ class
Столбец ↔ column
Строка ↔ row
Заполнено ↔ filled
Пусто ↔ empty
Добавить ↔ add
Сохранить ↔ save
Импорт ↔ import
Экспорт ↔ export
Сбросить ↔ reset
Применить ↔ apply
Проверить ↔ check
Пересчитать ↔ recalculate
Обновить ↔ update
Всего записей ↔ total records
Найдено: {} ↔ Found: {}
Оставлено: {} ↔ Kept: {}
Исключено: {} ↔ Excluded: {}
Включено: {} ↔ Included: {}
Без решения ↔ undecided
Включено ↔ included
Исключено ↔ excluded
Возможно ↔ maybe
Сигналы ↔ signals
Дубликаты ↔ duplicates
Дубликаты: {} ↔ duplicates: {}
Проект сохранён ↔ Project saved
Журнал ↔ journal
Том ↔ volume
Выпуск ↔ issue
Страницы ↔ pages
Авторы (по строке) ↔ authors (one per line)
Методы ↔ Methods
Выводы ↔ Conclusions
Гетерогенность ↔ Heterogeneity
Публикационное смещение ↔ Publication bias
Косвенность ↔ Indirectness
Несообщение ↔ Inconsistency
Неточность ↔ Imprecision
Риск смещений (RoB) ↔ Risk of bias (RoB)
large effect ↔ large effect
`;
