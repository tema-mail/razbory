# Розалия – карта двух сайтов: розница rozalii.ru и опт opt.rozalii.ru

**Вывод: опт – на поддомен opt.rozalii.ru, это верное решение для SEO. Главная причина: в Вебмастере регион задаётся на весь сайт целиком. Розницу продвигаем на Москву и область, опт – на всю Россию. Карта готова: в рознице 99 страниц для поиска, в опте 12 плюс регионы отгрузки. Все адреса по-английски, со старых адресов Тильды стоит 301. Верстаю после твоего «да» на карту.**

Источник: карта от 26.10, спрос Вордстата 27.10 (08.09–07.10.2026), КП 02.11, SEO-отчёт 22.12. Файл карты – `~/Sites/rozalii/docs/karta-sayta-2027.md`, адреса карточек – `docs/karta-2027-tovary.json`.

## 1. Поддомен или папка – поддомен

| Довод | Почему важно |
|---|---|
| **Регион в Вебмастере – один на сайт** | Розница – Москва и область: «ритуальные венки» 2 268 запросов в месяц, из них 18 в Сергиевом Посаде. Опт – вся Россия: «венки оптом» 1 272, из них 143 в Москве и области. В папке пришлось бы выбрать один регион и потерять половину спроса |
| **Разный спрос, без каннибализации** | Сейчас на розничный запрос «венки сергиев посад» Google ставит оптовую /corparate. На разных сайтах каждый запрос получит свою страницу |
| **Терять нечего** | Домену 3 месяца, в поиске Яндекса 15 страниц, в топ-10 ни одного запроса. Опт на поддомене стартует с того же нуля. В КП клиенту уже обещан opt.rozalii.ru |

- **Минус поддомена:** растёт отдельно и не берёт силу основного сайта. Закрываем ссылками «Оптовикам» и «Розница» в шапке и подвале обоих сайтов, одним брендом и одной карточкой Яндекс Бизнеса.
- **Учёт:** две площадки в Вебмастере, две карты сайта, один счётчик Метрики на оба домена – заявки разделятся по каналу.
- **Когда была бы нужна папка:** если бы опт продавали в том же регионе, что и розницу. Это не наш случай.

## 2. Розница – rozalii.ru, регион «Москва и область»

```
/                                         Главная
├── /catalog/                             Хаб «Общий каталог»
│   ├── /catalog/funeral-wreaths/         Каталог «Ритуальные венки» (58)
│   │   ├── /catalog/funeral-wreaths/90-cm/    Каталог «Венки 90 см» (9)
│   │   ├── /catalog/funeral-wreaths/110-cm/   Каталог «Венки 110 см» (25)
│   │   ├── /catalog/funeral-wreaths/125-cm/   Каталог «Венки 125 см» (11)
│   │   ├── /catalog/funeral-wreaths/140-cm/   Каталог «Венки 140 см» (13: элитные + под заказ)
│   │   └── /catalog/funeral-wreaths/<имя>-<размер>-cm/   Карточки (58)
│   ├── /catalog/cemetery-wreaths/        Каталог «Венки на кладбище» – подборка 90–110 см, к памятным датам и Радонице
│   ├── /catalog/funeral-baskets/         Каталог «Ритуальные корзины» (8) → /basket-NN/
│   └── /catalog/potted-arrangements/     Каталог «Композиции в горшках» (3) → /arrangement-NN/
├── /services/                            Хаб «Услуги»
│   ├── /services/delivery-to-farewell/   Доставка к месту прощания
│   ├── /services/memorial-date/          Возложение к памятной дате
│   ├── /services/farewell-hall/          Оформление зала прощания
│   └── /services/mourning-ribbons/       Траурные ленты с надписью
├── /delivery/                            Хаб «Доставка и оплата» – таблица городов, сроков, цен
│   ├── /delivery/sergiev-posad/          Страница города
│   ├── /delivery/moscow/
│   ├── /delivery/pushkino/
│   └── /delivery/mytishchi/
├── /blog/                                Хаб «Статьи»
│   ├── /blog/how-to-choose-funeral-wreath/
│   ├── /blog/what-to-write-on-mourning-ribbon/
│   ├── /blog/wreath-size-guide/
│   ├── /blog/cemetery-wreath-for-memorial-day/
│   └── /blog/radonitsa-2027/
├── /about/  /contacts/                   Страницы
├── /privacy-policy/  /user-agreement/    Юридические
└── техн.: /cart/ /thank-you/ /404 /sitemap/ /sitemap.xml /robots.txt; админка – admin.rozalii.ru
```

- **Новые коммерческие страницы:** 4 размера (90 / 110 / 125 / 140, цена «от» в title), «Венки на кладбище» (920 запросов), «Траурные ленты», 4 города доставки, 5 статей. «Траурный венок» (1 411) и «искусственные венки» (579) отдельными страницами не делаю: это те же товары и тот же каталог, отдельная страница съест «ритуальные венки». Эти слова пойдут в title и текст каталога.
- **Города:** Сергиев Посад, Москва (490 «ритуальные венки москва»), Пушкино (90), Мытищи (76). Остальные города – строками таблицы в «Доставке». Районы и метро, как у Венки24, не делаем: на новом домене это дорвей.

## 3. Опт – opt.rozalii.ru, регион «Россия»

```
/                                Главная «Ритуальные венки оптом от производителя»
├── /catalog/                    Хаб «Оптовый каталог» – сетка с оптовой ценой и артикулом, без своих карточек
│   ├── /catalog/wreaths/        Каталог «Венки оптом»
│   ├── /catalog/baskets/        Каталог «Корзины оптом»
│   └── /catalog/pots/           Каталог «Композиции в горшках оптом»
├── /price-list/                 Прайс-лист: таблица на странице + PDF
├── /cooperation/                Условия: минимальный заказ, скидки от объёма, оплата юрлиц, отсрочка, договор
├── /delivery/                   Доставка по России: свой транспорт по области, ТК
│   └── /delivery/<регион>/      Только регионы, куда реально отгружают (по ответу клиента)
├── /production/                 Производство: цех, объёмы, сроки
├── /components/                 Комплектующие оптом (ёрш, фоны, каркасы) – если делают
├── /contacts/
├── /privacy-policy/
└── техн.: /request/ (запрос прайса и заказ), /thank-you/, /404, /sitemap.xml, /robots.txt
```

- **Оптовых карточек товара нет:** те же 69 фото и описаний на втором домене стали бы дублями. В оптовом каталоге – сетка с артикулом и оптовой ценой, подробности – окном. ЛК не ставлю, как ты сказал: заказ уходит заявкой.
- **Прайс таблицей на странице** – чтобы поиск его видел; PDF – дополнительно.

## 4. Что строю после «да»

| Шаг | Что |
|---|---|
| Дизайн | Шрифты, цвета, блоки и вид их Тильды (Raleway + Montserrat, #003d20 / #489861) – компонентами Astro, а не тильдовским HTML. Те же фото и порядок товаров. Новые страницы собираю из тех же блоков. Чёрно-белый прототип не делаю: дизайн уже есть |
| Розница | 99 страниц, корзина → заявка, поиск, SEO на каждую страницу (site-seo), разметка Product / BreadcrumbList / FAQPage, 301 |
| Опт | 12 страниц, оптовый каталог, прайс, форма «запросить прайс / заказать» |
| Админка | Новая, по эталону Elite Rose, одна на оба сайта: страницы обоих сайтов, товары с розничной и оптовой ценой в одной карточке, заявки с каналом «розница / опт», Метрика, SEO, вход СВЕРХ админа |
| Стенд | rozalii.deford.ru, opt.rozalii.deford.ru, admin.rozalii.deford.ru на FirstVDS. Заявки со стенда в чат клиента не идут |
| Проверки | site-seo, site-tech, site-forms, site-shop, юр-проверка, защита – до показа |

## 5. Что зависит от клиента

- **Цены «от» и названия 53 товаров.** Пока их нет – «цена по запросу», товары с номером в адресе. Если клиент пришлёт названия до запуска, адреса поменяю без 301.
- **Города доставки и регионы опта.** Страницы городов и регионов собираю, но в поиск открываю только с реальными сроками и ценами. Без фактов страница города – шаблон, за который новый домен получит фильтр.
- **Условия опта.** /cooperation/ и прайс без них – каркас, в поиск не открываю.

Вопросы клиенту уже на странице согласования: https://deford-studio.github.io/rozalii-plan-2027/

## 6. 301 со старых адресов Тильды

| Старый | Новый |
|---|---|
| /catalog | /catalog/ |
| /catalog/ritual_wreaths | /catalog/funeral-wreaths/ |
| /catalog/ritual_baskets | /catalog/funeral-baskets/ |
| /catalog/pot | /catalog/potted-arrangements/ |
| /catalog/compositions | /catalog/ |
| /additional_services | /services/ |
| /additional_services/to_the_place_of_farewell | /services/delivery-to-farewell/ |
| /additional_services/the_memorable_date | /services/memorial-date/ |
| /additional_services/farewell_hall | /services/farewell-hall/ |
| /corparate | https://opt.rozalii.ru/ |
| /deliveri, /delivery | /delivery/ |
| /about | /about/ |
| /contact | /contacts/ |
| /policy | /privacy-policy/ |
| /agreement | /user-agreement/ |
| /thankpage | /thank-you/ |
| /page231453409.html, /page231454909.html | / |
| /sitemap-store.xml | /sitemap.xml |
| `*/tproduct/<uid>-*` | новый адрес по uid из docs/karta-2027-tovary.json |

## 7. Карточки товаров – 69

| Новый адрес | Название | Старый адрес |
|---|---|---|
| /catalog/potted-arrangements/arrangement-01/ | Композиция в горшке 01 *(заглушка)* | /catalog/pot/tproduct/893485335523-gorshki-tovar-01 |
| /catalog/potted-arrangements/arrangement-02/ | Композиция в горшке 02 *(заглушка)* | /catalog/pot/tproduct/806062424243-gorshki-tovar-02 |
| /catalog/potted-arrangements/arrangement-03/ | Композиция в горшке 03 *(заглушка)* | /catalog/pot/tproduct/243753903473-gorshki-tovar-03 |
| /catalog/funeral-baskets/basket-01/ | Плетёная корзина 01 *(заглушка)* | /catalog/ritual_baskets/tproduct/400756739713-korzini-pletennie-tovar-01 |
| /catalog/funeral-baskets/basket-02/ | Плетёная корзина 02 *(заглушка)* | /catalog/ritual_baskets/tproduct/393078372883-korzini-pletennie-tovar-02 |
| /catalog/funeral-baskets/basket-03/ | Плетёная корзина 03 *(заглушка)* | /catalog/ritual_baskets/tproduct/779948694463-korzini-pletennie-tovar-03 |
| /catalog/funeral-baskets/basket-04/ | Плетёная корзина 04 *(заглушка)* | /catalog/ritual_baskets/tproduct/858759090423-korzini-pletennie-tovar-04 |
| /catalog/funeral-baskets/basket-05/ | Плетёная корзина 05 *(заглушка)* | /catalog/ritual_baskets/tproduct/558290938043-korzini-pletennie-tovar-05 |
| /catalog/funeral-baskets/basket-06/ | Плетёная корзина 06 *(заглушка)* | /catalog/ritual_baskets/tproduct/318126349383-korzini-pletennie-tovar-06 |
| /catalog/funeral-baskets/basket-07/ | Плетёная корзина 07 *(заглушка)* | /catalog/ritual_baskets/tproduct/354885413983-korzini-pletennie-tovar-07 |
| /catalog/funeral-baskets/basket-08/ | Плетёная корзина 08 *(заглушка)* | /catalog/ritual_baskets/tproduct/246708027253-korzini-pletennie-tovar-08 |
| /catalog/funeral-wreaths/wreath-elite-140-cm-01/ | Венок элитный 140 см, №01 *(заглушка)* | /catalog/ritual_wreaths/tproduct/676595958013-140-el-2-tovar-01 |
| /catalog/funeral-wreaths/wreath-elite-140-cm-02/ | Венок элитный 140 см, №02 *(заглушка)* | /catalog/ritual_wreaths/tproduct/439531332053-140-el-2-tovar-02 |
| /catalog/funeral-wreaths/wreath-elite-140-cm-03/ | Венок элитный 140 см, №03 *(заглушка)* | /catalog/ritual_wreaths/tproduct/683584542043-140-el-2-tovar-03 |
| /catalog/funeral-wreaths/wreath-elite-140-cm-04/ | Венок элитный 140 см, №04 *(заглушка)* | /catalog/ritual_wreaths/tproduct/948023388093-140-el-2-tovar-04 |
| /catalog/funeral-wreaths/wreath-elite-140-cm-05/ | Венок элитный 140 см, №05 *(заглушка)* | /catalog/ritual_wreaths/tproduct/421342824183-140-el-2-tovar-05 |
| /catalog/funeral-wreaths/wreath-elite-140-cm-06/ | Венок элитный 140 см, №06 *(заглушка)* | /catalog/ritual_wreaths/tproduct/818098962463-140-el-2-tovar-06 |
| /catalog/funeral-wreaths/wreath-elite-140-cm-07/ | Венок элитный 140 см, №07 *(заглушка)* | /catalog/ritual_wreaths/tproduct/924045230643-140-el-2-tovar-07 |
| /catalog/funeral-wreaths/wreath-elite-140-cm-08/ | Венок элитный 140 см, №08 *(заглушка)* | /catalog/ritual_wreaths/tproduct/616749233613-140-el-2-tovar-08 |
| /catalog/funeral-wreaths/wreath-elite-140-cm-09/ | Венок элитный 140 см, №09 *(заглушка)* | /catalog/ritual_wreaths/tproduct/140984189463-140-el-2-tovar-09 |
| /catalog/funeral-wreaths/florentsiya-elite-140-cm/ | Венок «Флоренция» элитный 140 см | /catalog/ritual_wreaths/tproduct/363646447713-florentsiya |
| /catalog/funeral-wreaths/wreath-110-cm-01/ | Венок 110 см, №01 *(заглушка)* | /catalog/ritual_wreaths/tproduct/778066232073-venki-110-tovar-01 |
| /catalog/funeral-wreaths/amur-110-cm/ | Венок «Амур» 110 см | /catalog/ritual_wreaths/tproduct/683702384973-amur |
| /catalog/funeral-wreaths/diagonal-110-cm/ | Венок «Диагональ» 110 см | /catalog/ritual_wreaths/tproduct/519006791653-diagonal |
| /catalog/funeral-wreaths/wreath-110-cm-04/ | Венок 110 см, №04 *(заглушка)* | /catalog/ritual_wreaths/tproduct/446133019823-venki-110-tovar-04 |
| /catalog/funeral-wreaths/wreath-110-cm-05/ | Венок 110 см, №05 *(заглушка)* | /catalog/ritual_wreaths/tproduct/770211024963-venki-110-tovar-05 |
| /catalog/funeral-wreaths/wreath-110-cm-06/ | Венок 110 см, №06 *(заглушка)* | /catalog/ritual_wreaths/tproduct/573369476743-venki-110-tovar-06 |
| /catalog/funeral-wreaths/wreath-110-cm-07/ | Венок 110 см, №07 *(заглушка)* | /catalog/ritual_wreaths/tproduct/291331091803-venki-110-tovar-07 |
| /catalog/funeral-wreaths/wreath-110-cm-08/ | Венок 110 см, №08 *(заглушка)* | /catalog/ritual_wreaths/tproduct/466638561093-venki-110-tovar-08 |
| /catalog/funeral-wreaths/wreath-110-cm-09/ | Венок 110 см, №09 *(заглушка)* | /catalog/ritual_wreaths/tproduct/847450288093-venki-110-tovar-09 |
| /catalog/funeral-wreaths/wreath-110-cm-10/ | Венок 110 см, №10 *(заглушка)* | /catalog/ritual_wreaths/tproduct/744855633563-venki-110-tovar-10 |
| /catalog/funeral-wreaths/liliya-110-cm/ | Венок «Лилия» 110 см | /catalog/ritual_wreaths/tproduct/334054129253-liliya |
| /catalog/funeral-wreaths/luch-110-cm/ | Венок «Луч» 110 см | /catalog/ritual_wreaths/tproduct/781760509943-luch |
| /catalog/funeral-wreaths/wreath-110-cm-13/ | Венок 110 см, №13 *(заглушка)* | /catalog/ritual_wreaths/tproduct/636559134473-venki-110-tovar-13 |
| /catalog/funeral-wreaths/wreath-110-cm-14/ | Венок 110 см, №14 *(заглушка)* | /catalog/ritual_wreaths/tproduct/635692062583-venki-110-tovar-14 |
| /catalog/funeral-wreaths/wreath-110-cm-15/ | Венок 110 см, №15 *(заглушка)* | /catalog/ritual_wreaths/tproduct/117630952853-venki-110-tovar-15 |
| /catalog/funeral-wreaths/siren-110-cm/ | Венок «Сирень» 110 см | /catalog/ritual_wreaths/tproduct/192914144583-siren |
| /catalog/funeral-wreaths/verona-110-cm/ | Венок «Верона» 110 см | /catalog/ritual_wreaths/tproduct/850770617843-verona |
| /catalog/funeral-wreaths/kaplya-110-cm/ | Венок «Капля» 110 см | /catalog/ritual_wreaths/tproduct/403438239123-kaplya |
| /catalog/funeral-wreaths/nezhnost-110-cm/ | Венок «Нежность» 110 см | /catalog/ritual_wreaths/tproduct/734060460463-nezhnost |
| /catalog/funeral-wreaths/pamyat-110-cm/ | Венок «Память» 110 см | /catalog/ritual_wreaths/tproduct/804428191953-pamyat |
| /catalog/funeral-wreaths/provans-110-cm/ | Венок «Прованс» 110 см | /catalog/ritual_wreaths/tproduct/342716842773-provans |
| /catalog/funeral-wreaths/elegiya-110-cm/ | Венок «Элегия» 110 см | /catalog/ritual_wreaths/tproduct/572262236833-elegiya |
| /catalog/funeral-wreaths/wreath-110-cm-23/ | Венок 110 см, №23 *(заглушка)* | /catalog/ritual_wreaths/tproduct/411454310953-venki-110-tovar-23 |
| /catalog/funeral-wreaths/wreath-110-cm-24/ | Венок 110 см, №24 *(заглушка)* | /catalog/ritual_wreaths/tproduct/832743454933-venki-110-tovar-24 |
| /catalog/funeral-wreaths/wreath-110-cm-25/ | Венок 110 см, №25 *(заглушка)* | /catalog/ritual_wreaths/tproduct/922138369853-venki-110-tovar-25 |
| /catalog/funeral-wreaths/amur-90-cm/ | Венок «Амур» 90 см | /catalog/ritual_wreaths/tproduct/342344192333-amur |
| /catalog/funeral-wreaths/diagonal-90-cm/ | Венок «Диагональ» 90 см | /catalog/ritual_wreaths/tproduct/823238585333-diagonal |
| /catalog/funeral-wreaths/wreath-90-cm-03/ | Венок 90 см, №03 *(заглушка)* | /catalog/ritual_wreaths/tproduct/268101753333-venki-90-tovar-03 |
| /catalog/funeral-wreaths/wreath-90-cm-04/ | Венок 90 см, №04 *(заглушка)* | /catalog/ritual_wreaths/tproduct/549709676523-venki-90-tovar-04 |
| /catalog/funeral-wreaths/wreath-90-cm-05/ | Венок 90 см, №05 *(заглушка)* | /catalog/ritual_wreaths/tproduct/140323239003-venki-90-tovar-05 |
| /catalog/funeral-wreaths/wreath-90-cm-06/ | Венок 90 см, №06 *(заглушка)* | /catalog/ritual_wreaths/tproduct/692166336323-venki-90-tovar-06 |
| /catalog/funeral-wreaths/wreath-90-cm-07/ | Венок 90 см, №07 *(заглушка)* | /catalog/ritual_wreaths/tproduct/718126351993-venki-90-tovar-07 |
| /catalog/funeral-wreaths/wreath-90-cm-08/ | Венок 90 см, №08 *(заглушка)* | /catalog/ritual_wreaths/tproduct/187793060513-venki-90-tovar-08 |
| /catalog/funeral-wreaths/wreath-90-cm-09/ | Венок 90 см, №09 *(заглушка)* | /catalog/ritual_wreaths/tproduct/745703507863-venki-90-tovar-09 |
| /catalog/funeral-wreaths/wreath-125-cm-01/ | Венок 125 см, №01 *(заглушка)* | /catalog/ritual_wreaths/tproduct/479745558153-venki-125-tovar-01 |
| /catalog/funeral-wreaths/wreath-125-cm-02/ | Венок 125 см, №02 *(заглушка)* | /catalog/ritual_wreaths/tproduct/493611219543-venki-125-tovar-02 |
| /catalog/funeral-wreaths/wreath-125-cm-03/ | Венок 125 см, №03 *(заглушка)* | /catalog/ritual_wreaths/tproduct/869014373103-venki-125-tovar-03 |
| /catalog/funeral-wreaths/wreath-125-cm-04/ | Венок 125 см, №04 *(заглушка)* | /catalog/ritual_wreaths/tproduct/109483081453-venki-125-tovar-04 |
| /catalog/funeral-wreaths/wreath-125-cm-05/ | Венок 125 см, №05 *(заглушка)* | /catalog/ritual_wreaths/tproduct/807048204553-venki-125-tovar-05 |
| /catalog/funeral-wreaths/wreath-125-cm-06/ | Венок 125 см, №06 *(заглушка)* | /catalog/ritual_wreaths/tproduct/814619078003-venki-125-tovar-06 |
| /catalog/funeral-wreaths/wreath-125-cm-07/ | Венок 125 см, №07 *(заглушка)* | /catalog/ritual_wreaths/tproduct/286289508743-venki-125-tovar-07 |
| /catalog/funeral-wreaths/wreath-125-cm-08/ | Венок 125 см, №08 *(заглушка)* | /catalog/ritual_wreaths/tproduct/658410559203-venki-125-tovar-08 |
| /catalog/funeral-wreaths/wreath-125-cm-09/ | Венок 125 см, №09 *(заглушка)* | /catalog/ritual_wreaths/tproduct/436273345343-venki-125-tovar-09 |
| /catalog/funeral-wreaths/pamyat-125-cm/ | Венок «Память» 125 см | /catalog/ritual_wreaths/tproduct/361598492293-pamyat |
| /catalog/funeral-wreaths/serdtse-125-cm/ | Венок «Сердце» 125 см | /catalog/ritual_wreaths/tproduct/429021369293-serdtse |
| /catalog/funeral-wreaths/wreath-140-cm-custom-01/ | Венок 140 см под заказ, №01 *(заглушка)* | /catalog/ritual_wreaths/tproduct/533013343503-venki-140-zakaz-tovar-01 |
| /catalog/funeral-wreaths/wreath-140-cm-custom-02/ | Венок 140 см под заказ, №02 *(заглушка)* | /catalog/ritual_wreaths/tproduct/733204135013-venki-140-zakaz-tovar-02 |
| /catalog/funeral-wreaths/wreath-140-cm-custom-03/ | Венок 140 см под заказ, №03 *(заглушка)* | /catalog/ritual_wreaths/tproduct/595126867683-venki-140-zakaz-tovar-03 |

## Нужно от тебя

- «Да» на карту или правки. После «да» сразу верстаю розницу, опт и админку.

## Что раскрыть

- Почему «Траурный венок» не отдельной страницей – могу показать выдачу.
- Нужен ли всё-таки чёрно-белый прототип новых страниц.
