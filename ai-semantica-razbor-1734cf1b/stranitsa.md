# AI Semantica: полная карта сервиса, чтобы сделать свой или взять куски

**Вывод.** Semantica – это конвейер «как нейросети видят бренд»: задаём промпты 11 нейросетям, считаем упоминания, ссылки и место в списке, а потом закрываем дыры контентом, публикациями и GEO-аутричем. Под капотом ~30 разделов кабинета, 151 инструмент MCP и открытый REST. Ядро (скан + отчёт) – самая дорогая часть; аутрич, FAQ, llms.txt, Agent Ready, аудит разметки – отдельные модули, их можно брать по одному.

Снято 07.12.2026 по твоему ключу: MCP-сервер целиком (151 инструмент со схемами), REST-документация, JS-сборка кабинета (словарь на 7 110 подписей – это все тексты всех экранов), живые ответы API по твоему проекту Evolution. Платные действия (сканы, запуск агента, генерации) не запускал – только чтение.

## 1. Как устроено ядро: проект → темы → промпты → скан → метрики

- **Проект** = домен + бренд + синонимы бренда + доп. домены + страна/город + языки сайта + выбранные нейросети + расписание скана (по умолчанию раз в неделю ~06:13 МСК).
- **Темы** (2–5 на старте) и **промпты** внутри тем. У темы свои гео и язык, тему можно «заморозить». Теги на промпты. Импорт файлом: строка `#текст#` – тема, остальное – промпты.
- **Онбординг**: домен → проверка (не казино/скам) → определение языков → выбор нейросетей → ИИ генерирует темы → подтверждение → ИИ генерирует промпты на основе реального спроса (Wordstat) → подтверждение → скан 1–2 минуты. Пока идёт скан – просят телефон и мессенджер (сбор лида).
- **Скан** = каждый промпт × каждая нейросеть. 11 нейросетей: ChatGPT, Claude, Gemini, Perplexity, DeepSeek, Grok, Google AI Overviews, Google AI Mode, Алиса (YandexGPT), Yandex AEO (нейропоиск), GigaChat. Можно включить доп. версии моделей отдельной колонкой. «Досканировать пропущенные пары» – если нейросеть не ответила.
- **Что считают в каждом ответе** (4 стадии скана): упоминание бренда в тексте (zero-click 💬), сайт в источниках (cited 🔗), позиция бренда в перечислении (1 = первый), тональность (хвалит/ругает). Плюс все чужие бренды и домены из ответа.
- **Ручные (UI) сканы** – тот же промпт через веб-интерфейс нейросети со скриншотом, сравнение «UI против API»; для ChatGPT ещё видно его поисковые запросы и товарные карточки.

Твой проект сейчас: evolutioncarservice.com, 20 промптов × 10 нейросетей = 200 ответов, видимость 58%. ChatGPT 100%, Алиса 95%, Perplexity 90%, Gemini 85%, DeepSeek 0%, Grok 5%. Триал до 14.12.

## 2. GEO-аутрич (раздел, который у тебя открыт) – подробно

**Суть одной фразой:** агент берёт из сканов статьи, которые нейросети цитируют по твоим промптам, где есть конкуренты, а тебя нет, и готовит заход к автору: куда вставиться, с чем, письмо, вставку, напоминание; потом сам ведёт переписку и проверяет, добавили ли.

**Конвейер:**

1. Источник наводок – цитаты из сканов (URL, которые нейросети ставят в источники). Кнопка «Найти наводки» берёт до 5 статей за запуск; есть автозапуск после каждого нового скана с лимитом «наводок в неделю» (по умолчанию 10).
2. Агент читает страницу и отбраковывает неподходящие (у тебя: 14 отбракованы, 1 – «страница не открылась»). Важно: без заполненного «контекста компании» (продукт, цены, отличия) агенту нечего писать и он режет больше статей – у тебя контекст пустой.
3. По каждой статье – **карточка наводки**: сколько раз её цитируют, по каким промптам и в каких нейросетях, какие конкуренты в ней есть, приоритет (score), а также три поля агента: **«Куда зайти»** (место вставки), **«С чем заходить»** (угол), **«Почему сработает»**.
4. **Контакт автора**: найден email (с проверкой, что домен принимает письма) / есть личка автора / только форма или соцсеть / не найден (тогда совет писать в редакцию).
5. **Письмо**: тема + текст письма + «готовая вставка» (абзац под чертой, который автор может просто вставить) + напоминание через 4–5 дней. Можно попросить «другой угол» с пожеланием («сделай упор на цену»).
6. **Отправка**: вручную (скопировать / открыть в почте, отметить «отправлено») или со своего ящика – подключается Яндекс, Mail.ru, Gmail, корпоративная по SMTP/IMAP через пароль приложения, лимит писем в день (по умолчанию 20, до 100).
7. **Переписка**: агент читает только ответы на свои письма, классифицирует ответ – готов добавить / просит оплату / вопрос о продукте / обновит позже / отказ / просит не писать / автоответ – и предлагает варианты ответа.
8. **Проверка размещения**: кнопка «Проверить, добавили ли» – агент заходит на статью и ищет тебя.

**Воронка вверху экрана:** найдено статей → есть email автора → отправлено → ответили → добавили вас. **Вкладки:** Наводки, Переписка, Отправлено, Размещено, Пропущено.

**Деньги:** на Go списывается по стоимости генерации, на Enterprise входит в тариф. Ошибка «не хватило баланса» – прямо в карточке.

**API аутрича (внутренний, тот же ключ работает):**

| Действие | Запрос |
|---|---|
| Наводки, воронка, настройки, почта | `GET /api/promotion/outreach?projectId=` |
| Запустить агента | `POST /api/promotion/outreach/generate {projectId, limit:5}` |
| Правка карточки (тема, письмо, вставка, статус, пропуск) | `PATCH /api/promotion/outreach/leads/:id` |
| Другой угол | `POST …/leads/:id/regenerate {projectId, wish}` |
| Отправить письмо | `POST …/leads/:id/send {toEmail, subject, body, insertSnippet, followupBody, followupEnabled}` |
| Переписка / ответ автору | `GET …/leads/:id/thread`, `POST …/leads/:id/reply {body, inReplyToId}` |
| Проверить размещение | `POST …/leads/:id/check-placement` |
| Автозапуск и лимит | `PATCH /api/promotion/outreach/settings {autoEnabled, weeklyLimit}` |
| Почта | `POST /api/promotion/outreach/mailbox {email, password, fromName, dailyLimit, smtp/imap}`, `…/mailbox/disconnect` |

**Модель данных наводки** (поля из живого ответа): url, host, title, citationsCount, promptProviders[{query, provider}], providers[], competitorsPresent[], score, insertPosition, angle, rationale, insertSnippet, contacts[], contact, pitchSubject, pitchBody, followupBody, status (`analyzing → new → sent → replied → placed`, плюс `skipped`, `failed`), skipReason, errorMessage, origin (manual/auto), sentAt, placedAt, placementCheckedAt, followupEnabled, followupDueAt, followupsSent, lastReplyAt, awaitingAnswer. На уровне проекта: rejectedCount, contextFilled, mailbox, funnel, running, settings.

**Как повторить у нас:** список цитируемых URL у нас уже можно брать из своих сканов нейросетей → краулер страницы → LLM-разбор по контексту клиента (куда/с чем/почему + письмо) → поиск контакта на странице → IMAP/SMTP-ящик клиента с дневным лимитом → классификатор ответов → повторная проверка страницы. Это самый «продающий» модуль: заказчик видит не цифры, а конкретные письма.

## 3. Все разделы кабинета

| Раздел | Что делает | Что нужно, чтобы повторить |
|---|---|---|
| Панель управления | Видимость по сканам, сравнение с конкурентами, топ брендов и доменов (в т.ч. по каждой нейросети), типы цитируемых сайтов, видимость по языкам и регионам, свежие ответы | Ядро скана |
| Инсайты (GEO action plan) | Что изменилось между двумя сканами и почему (промпты, темы, страницы), главная цитируемая страница, идеи новых промптов из новых URL конкурентов и топ-СМИ, план на 30 дней | Ядро + LLM поверх данных |
| Промпты и темы | Таблица промпт × нейросеть × дата (15 последних сканов), фильтр по синонимам и доменам, теги, перенос, импорт/экспорт, ИИ-генерация тем и промптов | Ядро |
| Конкуренты и бренды | Избранные конкуренты с синонимами и доп. доменами, область видимости по темам, ИИ-подсказка «кого добавить», выгрузка в Excel | Ядро |
| Позиции zero-click | Место бренда в перечислениях внутри ответа, график по датам, ручная поправка позиции | Разбор ответа LLM |
| Тональность упоминаний | Тональность по брендам и сканам | LLM-классификатор |
| Ссылки | Обходит все сайты из ответов и ищет на них исходящие ссылки на тебя | Краулер |
| Упоминаемые страницы | Какие твои (или конкурента) страницы цитируют, каталог цитируемых сайтов, битые URL, на которые ссылаются нейросети | Ядро + проверка доступности |
| Отслеживание публикаций | Свои статьи (до 500 за раз): цитируют ли их нейросети, проверка индекса Яндекс/Google, просмотры (счётчик площадки или свой пиксель 1×1), ежемесячный отчёт на почту | Ядро + краулер + пиксель |
| Факт-чекинг | Факты о бренде из ответов (числа, годы, события) с источником, сверка с контекстом компании, «красные флаги» (типичная ложь), риски, пометка «неверно»; плановый поиск публикаций о бренде в вебе | LLM-извлечение + контекст |
| Query fan-out | На какие подзапросы ChatGPT и Яндекс раскладывают промпт и какие страницы берут | Доступ к поиску ChatGPT |
| Разовая проверка | Быстрый скан домена без проекта (лид-магнит) | Ядро |
| Контент: статьи в блог | Генератор статей: тон, длина, ключи с числом вхождений, skills (свои – до 24 на проект, импорт SKILL.md по ссылке), иллюстрации ИИ, темы с опорой на свежий веб (Perplexity) | LLM + контекст |
| Контент: FAQ, How-to | FAQ по промптам темы + JSON-LD FAQPage; How-to с разметкой HowTo; мини-инструмент «JSON-LD из своих текстов» | LLM |
| Капсулы ответов | Переписывает текст в формат, удобный для цитирования нейросетями | LLM |
| Контент-хаб | Доска статей (готовим → клиент проверяет → правки → ждёт публикации → вышла), редактор, комментарии и предложения правок, версии, проверка текста по контексту компании, импорт docx/pdf/md | Редактор + доска |
| Публикация | Отправка в 1 клик: WordPress, Lovable, LinkedIn, vc.ru, Sostav.ru, Tilda (через официальный MCP или RSS); ссылка сразу уходит в отслеживание | Интеграции |
| Маркировка рекламы | ИИ-арбитр: реклама ли текст по 38-ФЗ, erid вручную или через API ОРД Яндекса, показы в ОРД раз в месяц | ОРД API + LLM |
| Автоматизации | Цепочки по событию или расписанию: генерация → публикация → отслеживание → письмо команде | Очереди |
| GEO-аутрич | См. раздел 2 | Ядро + краулер + почта |
| Аудит микроразметки | Обход сайта, JSON-LD по страницам, оценки и советы | Краулер + LLM |
| Генератор llms.txt | Обход сайта и файл по спецификации llmstxt.org | Краулер + LLM |
| Agent Ready | Заходит на страницу как GPTBot, ClaudeBot, PerplexityBot, Google-Extended, YandexBot и др.: код ответа, блок-страницы и капчи, robots.txt, sitemap, наличие llms.txt; у платных – каждую ночь с письмом при сбое | Простой HTTP-скрипт |
| AI Commerce | Аудит YML-фида под Алису AI, цены товаров в Алисе против конкурентов (скриншот + распознавание), аудит карточки на Яндекс Маркете | UI-скан Алисы + vision |
| ИИ-ассистент «Ната» | Чат по твоим данным с инструментами (драйверы видимости, Google Trends), режим Deep Research, свои skills; 30 вопросов в месяц на подписке | LLM + те же инструменты |
| Задачи | Задачи, которые команда Semantica ведёт по проекту (их агентская услуга) | – |
| Агентство | Кабинет агентства: клиенты, их проекты и сканы, свой логотип (white label), CRM клиентов | Мультиаккаунт |
| Виджет | Плашка на сайт «Нас рекомендуют нейросети», обновляется после скана | Ядро |
| Команда, рефералка, API и MCP | Участники с полным доступом, 25% с оплат приглашённых в первый год, ключи API для BI (Power BI, Tableau, Looker, Metabase) | – |

## 4. Деньги: два пути

- **Go (самообслуживание)**: предоплаченный баланс, списание за факт. Цены из кабинета (`/api/token/go-pricing`, расчётная база 50 промптов на скан): ChatGPT $1,60 · Алиса $2,76 · GigaChat $0,48 · DeepSeek $1,53 · Perplexity $0,60 · Gemini $2,50 · Google AIO $1,35 · Claude $1,25 · Yandex AEO $6,09 · Google AI Mode $0,75 · Grok $5,00. Пакет «7 основных» $10,82, «все 11» $23,91. Инструменты: генерация промптов и тем $0,01, Wordstat $0,0005 за запрос, ИИ $0,01 за 1 000 токенов. Комиссия 4%, курс 100 ₽ за $, приветственный бонус $2,5.
- **Enterprise**: от $490 / 40 000 ₽ в месяц – базовый (1 проект), расширенный $980 / 80 000 ₽ (5 проектов), договор и команда ведёт GEO за клиента.
- Первый проект и первый скан бесплатно (для русскоязычных), триал 7 дней. Оплата: карта РФ и СБП (Точка), счёт юрлицу с автоактом, Stripe, CloudPayments, инвойс за рубеж.

Одна неясность: подпись в кабинете у цен – «за 1 промпт», а в данных стоит база 50 промптов. По порядку цен вероятнее, что это прогон 50 промптов. Проверить можно только платным сканом.

## 5. API и MCP – что открыто наружу

- **MCP** `https://mcp.ai-semantica.com/mcp` – 151 инструмент (список ниже), 2 интерактивных окна для Claude (график видимости, таблица скана), гайды. Сервер сам ведёт пользователя: регистрация прямо в чате кодом из письма, первый скан, предложение триала. Хорошая модель «продукт внутри чата» – стоит повторить.
- **Публичный REST** `/api/v1/…` – проекты, сканы (в т.ч. запуск `POST /scans`), упоминаемые страницы, публикации, тональность, BI-выгрузки (JSON и CSV), агентские эндпоинты. Ключ – в заголовке `X-API-Key` или `Bearer`.
- **Внутренний API кабинета** `/api/…` – тот же ключ пускает почти везде (аутрич, цены, баланс), кроме ИИ-ассистента. Через него можно автоматизировать всё, что есть в кабинете.

Ключ сохранил у тебя в `~/.config/ai-semantica/key` (доступ только тебе), чтобы следующие чаты не спрашивали.

## 6. Как делать свой: порядок и что брать отдельно

1. **Сначала дешёвые отдельные модули** (без ядра): Agent Ready, генератор llms.txt, аудит микроразметки, FAQ + JSON-LD. Их можно отдавать клиентам как бесплатные проверки-лид-магниты.
2. **Ядро скана**: промпты × нейросети через API (OpenRouter + Perplexity + YandexGPT + GigaChat; Google AIO и AI Mode – через выдачу), разбор ответа LLM-ом (бренд, ссылки, позиция, тональность), хранение, отчёт. Главные расходы – вызовы нейросетей, у них себестоимость видна из цен выше.
3. **Поверх ядра**: конкуренты, упоминаемые страницы, отслеживание публикаций, инсайты «что изменилось».
4. **GEO-аутрич** – на готовых цитатах из ядра; почта клиента по IMAP/SMTP.
5. **Контент и публикация**: у нас уже есть завод статей, Tilda MCP, главред – это подключается к ядру, а не пишется заново.

Что у нас уже есть из этого: спрос (Wordstat через XMLRiver), SEO-завод, публикация в Тильду, отслеживание позиций. Нет: самого скана нейросетей и разбора ответов – это и есть новая часть.

## Нужно от тебя

- Решить, что делаем: свой сервис целиком или первым модулем (я бы начал с аутрича или с ядра скана).
- Если хочешь живые скриншоты экранов – подключи расширение Claude в Chrome: сейчас оно не отвечает, поэтому экраны я разобрал по коду кабинета, а не глазами.
- Для теста аутрича на Evolution – заполнить «контекст компании» в Semantica (продукт, цены, отличия): без него агент отбраковывает статьи.

## Что раскрыть

- Схемы входов любого из 151 инструмента – файл [tools.json](tools.json).
- Полные тексты любого экрана (у меня весь словарь кабинета на 7 110 строк).
- Расчёт себестоимости своего скана против их цен.
- Прогон аутрича на Evolution (это платное действие – только по твоему «да»).
## Приложение 1. Все 151 инструмент MCP по группам

Сервер `mcp.ai-semantica.com/mcp`, вход – ключ `Bearer sem_…`. Полные схемы входов – в файле [tools.json](tools.json).


### Онбординг и регистрация в чате – 26

| Инструмент | Что делает |
|---|---|
| `onboarding_wizard_overview` | Semantica AI – how to add a site and run the first scan right in this chat: the onboarding steps as in the web app and which tool to call for each. |
| `onboarding_request_email_code` | Dialog: ask user for email in chat, then call this. |
| `onboarding_verify_email_code` | Dialog: optional after user tells you the 6-digit code. |
| `onboarding_register` | Dialog: after code + password from user in chat, call this. |
| `onboarding_list_providers` | Semantica AI – choose AI models step: list all 11 providers and their enabled state. |
| `onboarding_validate_site` | Semantica AI – setup step: domain validation (casino/scam and the like), same as the «Next» button in the UI. |
| `onboarding_save_geo_analytics` | Semantica AI – setup step: save the name of the GEO-analytics service (optional, as in the UI). |
| `onboarding_get_wizard_context` | Semantica AI – the checks the UI runs at the start of setup: whether a project exists, subscription, account profile (exists, subscription-info, account-profile). |
| `onboarding_detect_languages` | Semantica AI – «Prompt language» step: detects site languages by domain and returns promptLanguageOptions – prompt language candidates from the market (sales country), the site and the account languag |
| `onboarding_generate_topics` | Semantica AI – «Topics» step: topic generation (as in the UI). |
| `onboarding_confirm_topics` | Semantica AI – confirm topics step: accept the final topic list after generation (2-5 topics for v4). |
| `onboarding_generate_prompts` | Semantica AI – «Prompts» step: generation per topic (as in the UI). |
| `onboarding_confirm_prompts` | Semantica AI – confirm prompts step: accept the final prompts grouped by confirmed topic. |
| `onboarding_get_scan_setup_info` | Semantica AI – before starting a scan: limits and provider config (same as OnboardingScan). |
| `onboarding_get_project_prompts` | Semantica AI – after onboarding: list saved prompts grouped with their topics for review. |
| `onboarding_update_project_prompt` | Semantica AI – edit a saved onboarding prompt after the first scan. |
| `onboarding_whoami` | Semantica AI – profile of the current user. |
| `onboarding_set_account_type` | Semantica AI – account type business / agency (setup step in the UI). |
| `onboarding_start_scan` | Semantica AI – «Scan» step: create the project and start the crawl. |
| `onboarding_get_scan` | Semantica AI – the scan report (/ai-check/:id): status, progress and results. |
| `onboarding_complete` | Semantica AI – mark onboarding as completed (a flag in the profile). |
| `onboarding_start_trial` | Semantica AI – same as the «7 days free» button in the UI: complete-onboarding + start-trial. |
| `onboarding_choose_plan` | Semantica AI – record the approach the USER chose after registration: "go" (self-service, balance top-ups, usage-based) or "enterprise" (agency support, trial). |
| `onboarding_topup_checkout_url` | Semantica AI – Go balance top-up by card via Stripe (USD accounts): returns a Stripe Checkout url to open in a browser. |
| `onboarding_subscription_checkout_url` | Semantica AI – legacy basic/advanced subscription card checkout, NOT Go balance top-ups: complete-onboarding + create-subscription-checkout; returns the url to open in a browser. |
| `onboarding_get_billing_plans` | Semantica AI – legacy credit packages (GET /billing/plans), NOT Go or agency Enterprise pricing. |

### Проекты, настройки, темы и промпты – 12

| Инструмент | Что делает |
|---|---|
| `list_projects` | Get a list of Semantica projects. |
| `get_project` | Get details of a Semantica project by ID. |
| `append_project_topics_prompts` | Bulk-add topics and/or prompts to an existing project (writes to Semantica topics + prompt_topics). |
| `list_project_topics_prompts` | List a project's topics with their prompts, tags and locale: per-topic geo/language override plus the effective values after inheriting from the project. |
| `update_project_topics` | Bulk-update topics of a project: rename, change description, set geo location and answer language, freeze or unfreeze. |
| `delete_project_topics` | Bulk-delete topics of a project. |
| `update_project_prompts` | Bulk-edit prompts: change text, move to another topic, and set tags. |
| `delete_project_prompts` | Bulk-delete prompts from a project. |
| `list_all_projects` | Get ALL projects: your own projects plus all agency clients' projects combined. |
| `get_project_settings` | Project settings as in the dashboard: additional domains counted as the brand's own, brand name synonyms, selected AI providers, country/location, site languages and the weekly scan schedule. |
| `update_project_settings` | Update project settings. |
| `set_language` | Switch the language of Semantica AI texts (scan panels, insights, errors, tool messages) when the user explicitly asks to change it, e.g. |

### Сканы – 12

| Инструмент | Что делает |
|---|---|
| `list_scan_model_options` | Model versions that can be scanned next to each AI provider's default model. |
| `list_scans` | List brand visibility scans with pagination. |
| `run_project_scan` | Start a scan of an existing project across its topics and prompts – the "Scan" button in the dashboard. |
| `rescan_missing_pairs` | Scan only the missing prompt × provider pairs of a project, based on the current prompt set and the last completed scans – the "Rescan missing" action in the dashboard. |
| `get_project_scan_info` | Scan schedule of a project: when it was last scanned and when the next scheduled scan runs. |
| `get_active_scans` | Scans that are running right now, with progress (completed vs total prompt × provider pairs). |
| `get_scan_limits` | Scanning limits of the account: how many prompts per project are still available this week and when the window resets. |
| `rescan_publications` | Check all tracked links against the project's existing scans now (the "Rescan" button) and queue the search-engine index check. |
| `get_scan_results_bi` | Get detailed per-prompt scan results for BI analysis – each row contains a prompt, provider, mention flag, sentiment score, and no_company_mention flag (true = AI response has no company/brand names;  |
| `get_client_scans` | Get scans for a specific agency client. |
| `get_scan` | Get the full results of a scan by its ID. |
| `get_latest_scan` | Get the most recent brand visibility scan with an interactive results table (prompts, AI providers, mentions). |

### Конкуренты – 7

| Инструмент | Что делает |
|---|---|
| `get_project_competitors` | Get competitor data for a project: tracked (starred) competitors and mention-derived sites/brands from scans. |
| `add_project_competitor` | Add a competitor to a project's tracked (starred) competitors list (writes to Semantica tracked_competitors). |
| `update_project_competitor` | Update an existing tracked competitor: brand name, brand variants (synonyms), additional domains, or topic scoping. |
| `remove_project_competitor` | Remove a competitor from a project's tracked (starred) competitors list. |
| `get_competitor_suggestions` | Competitors Semantica AI suggests tracking for a project – the same card the dashboard shows after a scan: the AI groups the brands and domains that came up in the scan answers next to this brand. |
| `track_competitor_suggestions` | Accept the suggested competitors – the "Add" button of the dashboard card: each chosen one goes to the project's tracked competitors with its brand variants and extra domains, and the card stops being |
| `analyze_competitor_sentiment` | Analyze the sentiment of AI responses regarding specific competitors across given scans. |

### Аналитика и BI – 9

| Инструмент | Что делает |
|---|---|
| `get_insights` | Semantica AI insights – the "Insights" section of the dashboard: what the scans mean and where the growth is. |
| `get_project_metrics_report` | Authoritative Semantica AI project report matching the dashboard: overall and competitor visibility, mention rate by topic, top cited domains overall and by AI provider, and merged top brands. |
| `get_projects_summary` | Get a high-level summary for all projects: total scans, prompts, last scan date, domain. |
| `get_visibility_change_drivers` | Why visibility grew or dropped between the last two scans of a project. |
| `get_zero_click_positions` | Zero-click positions report: estimated rank of your brand (and tracked competitors) in ordered lists inside AI answers. |
| `get_mentioned_pages` | Get a list of pages/URLs cited in AI responses – for your project domain by default, or for a tracked competitor (competitorId) / arbitrary domain (domain). |
| `get_mentioned_pages_cited_sites` | Catalog of cited sites for the project (second view of the "Mentioned pages" report in the app). |
| `get_mentioned_pages_occurrences` | Get detailed occurrences of a specific URL being mentioned in AI responses (e.g. |
| `get_visibility_metrics` | Get historical brand visibility rows by provider and scan date – full scans only, matching the dashboard visibility chart (top-up scans of missing prompt/provider pairs are excluded: their totals cove |

### Факт-чекинг – 7

| Инструмент | Что делает |
|---|---|
| `list_pr_facts` | Semantica AI fact-checking – facts about the brand extracted from AI scan answers (same data as the dashboard «Fact-checking» tab). |
| `get_pr_fact_source_response` | Full text of the AI answer where a fact-check row was found – same scan, prompt and provider as in list_pr_facts. |
| `list_pr_fact_theme_groups` | Semantic theme groups («islands») for the fact-checking list – same grouping as in the dashboard fact-checking UI. |
| `get_pr_facts_new_count` | Badge counter of new fact-check items since the user last opened the fact-checking tab (same as the dashboard menu badge). |
| `recheck_pr_facts_context` | Re-run context check for recent project facts against the current company writing context (notes, files). |
| `mark_pr_fact_incorrect` | Mark a fact-check row as incorrect (specialist workflow – same as the dashboard «Mark incorrect»). |
| `unmark_pr_fact_incorrect` | Remove the «incorrect» mark from a fact-check row. |

### Отслеживание публикаций – 16

| Инструмент | Что делает |
|---|---|
| `list_publications` | List all tracked publications (articles, pages) for a project. |
| `add_publication` | Add a publication URL to tracking for a project. |
| `delete_publication` | Remove a publication from tracking for a project. |
| `list_publication_mentions` | Get AI-response mentions of tracked publications for a project. |
| `get_publications_tracking` | Start here for publication tracking – the "Publications tracking" page in one call. |
| `get_publication_citations` | Where one tracked link is cited: every prompt whose AI answers cite it, with mentionIdByProvider (AI model → mentionId). |
| `get_publication_mention_answer` | Full AI answer that cited a tracked link, with the sources the AI model listed (citations). |
| `get_publication_views_history` | Monthly public view counts of tracked links: views at the end of each month and delta vs the previous month. |
| `refresh_publication_views` | Re-read the public view counters of all tracked links from their pages now (paid plan; at most once per 5 minutes – throttled: true means it was skipped). |
| `get_publication_views_report` | Settings of the monthly email report on publication views: trackingEnabled, enabled, recipients, dayOfMonth (Moscow time), last sent period and next report date. |
| `save_publication_views_report` | Overwrite all settings of the monthly email report on publication views. |
| `send_publication_views_report` | Send the publication views report to the saved recipients now (paid plan). |
| `set_publication_indexing_engines` | Choose search engines for the index check of tracked links: ["yandex"], ["google"], both, [] (off) or null (automatic: by the AI models selected in the project). |
| `import_publications` | Add a list of links to publication tracking in one call (the "Import list" button), up to 500. |
| `send_content_hub_document_to_publication` | Send an approved document to the publication step – the same action as "Send to publication" in the dashboard. |
| `list_channel_publications` | History of what was published to a channel for this project: titles, URLs, dates and status. |

### Контент-хаб – 14

| Инструмент | Что делает |
|---|---|
| `upload_content_hub_image` | Upload an authorized PNG or JPEG (max 10 MB) to Content Hub media. |
| `create_content_hub_image_upload_url` | Get a one-time URL to upload a PNG or JPEG (max 10 MB) to Content Hub media when the client cannot send file bytes inline (Codex, Claude Code, Cursor and other agents with a shell). |
| `list_content_hub_documents` | List Content Hub documents of a project – the board in the dashboard. |
| `get_content_hub_document` | Get one Content Hub document with its content (HTML and Markdown), status, meta description and publication data. |
| `create_content_hub_document` | Create a Content Hub document in a project. |
| `create_content_hub_document_from_generation` | Turn a finished generation (blog article or HowTo) into a Content Hub document – the "Send to Content Hub" action in the dashboard. |
| `save_content_hub_document` | Save a new version of a Content Hub document. |
| `set_content_hub_document_status` | Move a document to any board column, in either direction, exactly as dragging a card on the dashboard board: in_progress (the team is writing), editing (client is reviewing), revising (the team is app |
| `set_content_hub_published_url` | Record where the document was published. |
| `get_content_hub_discussion` | Comments and suggested edits on a document: thread, anchors to fragments, who wrote what and what is still unresolved. |
| `add_content_hub_comment` | Add a comment to a document, optionally anchored to a quoted fragment. |
| `resolve_content_hub_comment` | Mark a comment thread as resolved. |
| `add_content_hub_suggestion` | Propose a concrete rewrite of a fragment: selectedHtml is the current text, afterHtml is the replacement. |
| `get_content_hub_revisions` | Version history of a document: who saved what and when, with labels. |

### Генераторы контента и аудит сайта – 10

| Инструмент | Что делает |
|---|---|
| `generate_content` | Generate content for a project with the built-in generators – the "Promotion" section of the dashboard. |
| `list_content_generations` | History of a generator: past runs with topics, status and ids. |
| `get_content_generation_quota` | Remaining monthly quota of a generator (blog, faq, howto have their own). |
| `get_blog_generation` | Get a finished blog article by generation id: full text, headings, meta description and images. |
| `generate_llm_txt` | Generate an llm.txt for a site – the map of meanings AI crawlers read to understand what the site is about. |
| `get_llm_txt` | Get a previously generated llm.txt by id. |
| `run_schema_audit` | Audit the structured data (JSON-LD schema.org) of a site: what markup exists per page, what is missing, page-level scores and concrete suggestions. |
| `get_schema_audit` | Get a finished structured-data audit by id. |
| `check_query_fan_out` | Show how a search model expands one prompt into sub-queries (query fan-out) and which sources it pulls for them. |
| `get_writing_context` | Get the full company writing context for a project – the same aggregated block used in Content Hub validation and AI generation: notes, uploaded files (including site crawl), rules learned from past e |

### Каналы публикации – 6

| Инструмент | Что делает |
|---|---|
| `get_publication_channel_settings` | Publication channel settings of a project: where and under which account the content is published. |
| `save_publication_channel_settings` | Configure a publication channel. |
| `verify_publication_channel` | Check channel credentials before publishing. |
| `publish_generation_to_channel` | Publish a finished generation to a channel. |
| `publish_custom_to_channel` | Publish arbitrary text (not produced by the built-in generators) to a channel – the "custom publication" flow of the dashboard. |
| `set_channel_ad_policy` | Per-channel ad policy: auto (AI arbiter decides per article), ad (always advertising), not_ad (never – the user takes responsibility). |

### Маркировка рекламы (38-ФЗ, ОРД) – 11

| Инструмент | Что делает |
|---|---|
| `check_ad_marking` | AI arbiter: is this text advertising under Russian law (38-FZ "On Advertising") on the given channel, and why. |
| `get_ad_marking_settings` | Ad marking settings of a project: mode (off / manual erid / Yandex ORD API), advertiser details, KKTU codes and per-channel policy (auto = AI arbiter decides, ad, not_ad). |
| `save_ad_marking_settings` | Configure ad marking. |
| `list_publication_ad_checks` | Published articles of the project (from publication tracking) with the AI arbiter verdict under Russian ad law 38-FZ: state = needs_erid (advertising without erid – a violation to fix), marked (erid p |
| `set_publication_erid` | Attach the erid the client obtained in their ORD cabinet to a published article from publication tracking. |
| `set_publication_ad_verdict` | Client decision over the AI arbiter for a published article: ad or not_ad (the client takes responsibility); null removes it. |
| `list_ad_creatives` | Registered ad creatives of a project: text, channel, erid, status (awaiting_erid, pending, registered, failed, superseded), publication URL and monthly impressions. |
| `list_ad_marking_debts` | Creatives shown last month without impressions data. |
| `set_ad_creative_erid` | Manual mode: attach the erid the user obtained in their ORD cabinet for this exact text. |
| `add_external_ad_creative` | Register an ad article the client published outside Semantica AI (e.g. |
| `submit_ad_impressions` | Monthly impressions of a published creative. |

### Агентство – 3

| Инструмент | Что делает |
|---|---|
| `list_agency_clients` | List agency clients. |
| `resolve_agency_client_id_by_email` | Find user id by email: agency keys resolve among managed clients; Semantica AI staff keys resolve any registered user. |
| `get_client_projects` | Get all projects belonging to a specific agency client. |

### Спрос: Wordstat и Google Trends – 8

| Инструмент | Что делает |
|---|---|
| `yandex_wordstat_top` | Yandex Wordstat (via Semantica): popular related search phrases and impression counts (~30 days). |
| `yandex_wordstat_dynamics` | Yandex Wordstat (via Semantica): time series of query volume for a phrase (daily / weekly / monthly). |
| `yandex_wordstat_regions` | Yandex Wordstat (via Semantica): distribution of query volume by region for a phrase over ~30 days. |
| `yandex_wordstat_regions_tree` | Yandex Wordstat (via Semantica): full hierarchical tree of region ids and labels supported by Wordstat. |
| `google_trends_related_queries` | Google Trends (via Semantica): related search queries (top + rising) for a seed keyword. |
| `google_trends_interest_over_time` | Google Trends (via Semantica): relative search interest over time (0–100 scale, 100 = peak in period). |
| `google_trends_interest_by_region` | Google Trends (via Semantica): where a keyword is most popular (0–100 relative interest by region). |
| `google_trends_related_topics` | Google Trends (via Semantica): related topics (top + rising) for a keyword. |

### AI Commerce: Алиса, Маркет, фид – 6

| Инструмент | Что делает |
|---|---|
| `ycp_feed_audit` | AI Commerce: audit a YML product feed (Yandex Goods) for Yandex Commerce Protocol and Alice AI readiness. |
| `ycp_price_check` | AI Commerce: start a selective price check of feed products inside Alice AI (UI scan + vision parsing of the shopping block). |
| `ycp_market_listing` | AI Commerce: analyze a Yandex Market product page by URL (market.yandex.ru). |
| `ycp_market_listing_result` | AI Commerce: get a saved Yandex Market listing audit by id (from ycp_market_listing). |
| `ycp_market_alice_check` | AI Commerce: Alice price check from Yandex Market product URLs. |
| `ycp_price_check_result` | AI Commerce: get the status and results of a price check started by ycp_price_check. |

### Agent Ready – 3

| Инструмент | Что делает |
|---|---|
| `agent_ready_check` | Run an Agent Ready probe for a URL: checks whether major AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, DeepSeek, YandexBot, etc.) can access the page – HTTP status, redirect chain, r |
| `agent_ready_history` | List past Agent Ready checks for the authenticated account, optionally filtered by project. |
| `agent_ready_get_check` | Get the full stored snapshot of a specific Agent Ready check by its history ID (returned by agent_ready_check or agent_ready_history). |

### Прочее – 1

| Инструмент | Что делает |
|---|---|
| `recheck_publication_ad` | Queue a tracked publication for (re)checking by the AI arbiter: loads the page, decides whether it is advertising and looks for an erid on the page. |

## Приложение 2. Публичный REST (/api/v1)

| Метод | Путь |
|---|---|
| GET | `/api/v1/projects`, `/api/v1/projects/:id` |
| GET / POST | `/api/v1/scans`, `/api/v1/scans/:id` (POST – запустить скан) |
| GET | `/api/v1/projects/:id/mentioned-pages`, `…/cited-sites`, `…/occurrences` |
| GET / POST / DELETE | `/api/v1/projects/:id/publications`, `…/publications/mentions`, `…/publications/:publicationId` |
| POST | `/api/v1/competitor-sentiment-by-scan` |
| GET | `/api/v1/bi/projects-summary`, `/bi/scan-results`, `/bi/visibility-metrics`, `/bi/zero-click-positions` (JSON и CSV) |
| GET | `/api/v1/agency/clients`, `…/clients/:clientId/projects`, `…/clients/:clientId/scans`, `/api/v1/agency/projects` |
| GET / POST / DELETE | `/api/v1/keys`, `/api/v1/keys/:id` (только после входа в кабинет) |

## Приложение 3. Экраны кабинета (маршруты)

`/dashboard` · `/onboarding` · `/prompts-and-topics` · `/competitors` · `/sentiment-mentions` · `/manual-scans` · `/position-tracking` · `/links` · `/mentioned-pages` · `/analytics/zero-click-positions` · `/analytics/query-fan-out-check` · `/analytics/publications-tracking` · `/analytics/pr-tools` · `/promotion` · `/promotion/geo-action-plan` · `/promotion/answer-capsules` · `/promotion/faq` · `/promotion/howto` · `/promotion/blog` · `/promotion/content-hub` · `/promotion/publication` · `/promotion/automations` · `/promotion/outreach` · `/promotion/schema-audit` · `/promotion/llm-txt` · `/promotion/agent-ready-check` · `/promotion/ycp-feed` · `/nata/chat` · `/tasks` · `/agency/clients` · `/agency/settings` · `/project-settings` · `/settings` · `/settings/api` · `/settings/widget` · `/settings/billing` · `/settings/tariffs` · `/team` · `/referrals` · `/activity-history`
