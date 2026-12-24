# ALEX KROWN: админка на телефоне – мануал по шагам и что неудобно

**Вывод:** заказчика в тупик заводит наша же кнопка «Оплаты и возвраты» в «Заявках» и «Продажах»: она открывает магазин отдельным адресом в новой вкладке, а там старый вид и нет ни меню, ни кнопки назад. В самой админке путь назад есть, но он неочевиден: значки внизу без подписей. Ниже – 14 сценариев с экранами телефона и 12 мест, которые мешают. Ничего не правил: жду, что скажешь менять.

**Как снято:** боевая админка, экран телефона 390 px, тёмная тема. Имена, телефоны, адреса и суммы закрыты точками – страница открытая. Нажми на экран, чтобы увеличить.

## Ответ заказчику: как вернуться из «Заказов»

1. Открывать админку по адресу **alex-krown.com/admin** – одна точка входа на всё.
2. Внизу экрана панель из пяти значков: Заявки, Продажи, Заказы, Товары и «≡».
3. Из «Заказов» в товары – значок футболки. В остальное (Страницы, Метрика, Клиенты, Промокоды, Лояльность) – «≡», откроется полное меню.

На его видео открыт **admin.alex-krown.com** – магазин сам по себе: светлый, сверху только «Заказы» и «Клиенты». Оттуда в товары и заявки не попасть никак. Туда ведёт кнопка «Оплаты и возвраты» в «Заявках» и «Продажах» и ссылка «в админке магазина» в карточке продажи – проверил по коду: все три открывают этот адрес в новой вкладке. Пока не поправили – вернуться можно только закрыв вкладку.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="07-zakazy.webp" alt="Правильно: «Заказы» внутри админки, внизу панель" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Правильно: «Заказы» внутри админки, внизу панель</figcaption></figure><figure style="margin:0"><img src="12-menu.webp" alt="«≡» – полное меню. Здесь подписи размыты – ошибка № 3" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">«≡» – полное меню. Здесь подписи размыты – ошибка № 3</figcaption></figure><figure style="margin:0"><img src="13-magazin-otdelno.webp" alt="Так было у заказчика: магазин отдельно, пути назад нет" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Так было у заказчика: магазин отдельно, пути назад нет</figcaption></figure></div>


## Что неудобно – 12 мест

Час работы считаю по 1000 ₽. Номера – чтобы ты ответил списком: «делаем 1, 2, 5».

| № | Что мешает | Как поправить | Цена |
|---|---|---|---|
| 1 | Кнопка «Оплаты и возвраты» в «Заявках» и «Продажах» и ссылка в карточке продажи открывают магазин отдельным адресом – тупик без пути назад | Кнопка ведёт в «Заказы» внутри админки; отдельный адрес сам перекидывает туда же | 1 ч, 1000 ₽ |
| 2 | Значки внизу без подписей – подпись только у открытого раздела | Подписи под всеми пятью значками | 1 ч, 1000 ₽ |
| 3 | Меню «≡» со страницы «Товары» открывается с размытыми подписями | Починить: с других страниц подписи видны | 0,5 ч, 500 ₽ |
| 4 | В «Заказах» и «Клиентах» сверху строка «Сменить пароль · Приложение для входа · Выйти · Выйти везде» | Убрать с экрана в меню «≡» | 1 ч, 1000 ₽ |
| 5 | Форма промокода в тёмной теме белая: не видно заголовка, названий полей и подписей у галочек | Перекрасить форму под тёмную тему | 1 ч, 1000 ₽ |
| 6 | Завести заказ вручную нельзя – только покупатель на сайте | Кнопка «Новый заказ» для менеджера: товары, покупатель, доставка, ссылка на оплату | 6–8 ч, 6000–8000 ₽ |
| 7 | «Заказы»: счётчики и строка входа занимают весь первый экран, список начинается внизу | Счётчики в одну строку, список выше | 1 ч, 1000 ₽ |
| 8 | «Заявки» списком и таблица «Продажи» – широкие таблицы, правые колонки обрезаны | На телефоне – карточками: имя, сумма, статус | 2 ч, 2000 ₽ |
| 9 | Доска заявок: колонки уезжают вбок, видно полторы | На телефоне – этапы кнопками сверху, как в «Заказах» | 2 ч, 2000 ₽ |
| 10 | «Страницы»: название статьи сжато в 4–5 строк, цифры ушли в край | Название во всю ширину, цифры строкой под ним | 2 ч, 2000 ₽ |
| 11 | Выручка в «Заказах» считает и тестовые заказы, в «Продажах» – без них: два разных числа | Одно правило счёта в обоих местах | 1 ч, 1000 ₽ |
| 12 | В списке товаров на телефоне нет цены; вкладки товара «Размеры и вес» и «SEO» спрятаны за краем | Цена в строке товара, вкладки с видимой прокруткой | 1,5 ч, 1500 ₽ |

Всё без пункта 6 – 14 часов, 14 000 ₽. С ручным заказом – 20–22 часа.

## 1. Вход

1. Открыть alex-krown.com/admin.
2. Ввести логин и пароль.
3. Оставить галочку «Оставаться в системе» – на своём телефоне входить заново не придётся.
4. Нажать «Войти».

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="01-vhod.webp" alt="Вход: логин, пароль, галочка" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Вход: логин, пароль, галочка</figcaption></figure></div>


## 2. Как ходить по админке

1. Нижняя панель – пять значков слева направо: Заявки, Продажи, Заказы, Товары, «≡».
2. Подпись видна только у открытого раздела.
3. «≡» открывает полное меню: Страницы, Товары, Заявки, Продажи, Метрика, Заказы, Клиенты, Промокоды, Лояльность, светлая тема, выход.
4. Когда открыто окно товара, панель прячется: сначала «Закрыть» или «Сохранить».

## 3. Новый заказ

Вручную заказ завести нельзя – такой кнопки нет ни в одном разделе. Заказ появляется, когда покупатель оформил его на сайте. Дальше менеджер ведёт его по этапам.

1. Открыть «Заказы». Сверху счётчики: ждут оплату, в работе, требуют внимания.
2. Этапы – кнопки: «Ждут оплату» → «Оплачены» → «Переданы» → «Выданы». Завершённые и отменённые – «Архив».
3. Покупатель оплатил – заказ сам переходит в «Оплачены», в Telegram приходит уведомление.
4. Нажать на заказ – откроется карточка: состав, сумма, оплата, доставка.
5. «Передать в доставку» – заказ уходит в «Переданы». «Везу сам» – если доставляете своими силами.
6. «Показать адрес и получателя» – адрес скрыт, пока не нажмёшь.
7. «Обновить статус» – подтянуть свежий статус доставки.
8. Оплата не видна – «Проверить в ЮKassa».
9. Отказ до отправки – «Отменить заказ». Возврат денег – «Вернуть всё» или «Вернуть часть».

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="07-zakazy.webp" alt="Заказы: счётчики и этапы" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Заказы: счётчики и этапы</figcaption></figure><figure style="margin:0"><img src="27-zakazy-oplacheny.webp" alt="Этап «Оплачены»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Этап «Оплачены»</figcaption></figure><figure style="margin:0"><img src="31-zakaz-kartochka.webp" alt="Карточка: «Передать в доставку», «Отменить заказ»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Карточка: «Передать в доставку», «Отменить заказ»</figcaption></figure><figure style="margin:0"><img src="32-zakaz-kartochka-niz.webp" alt="Ниже: «Везу сам», ЮKassa, возвраты" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Ниже: «Везу сам», ЮKassa, возвраты</figcaption></figure><figure style="margin:0"><img src="28-zakazy-peredany.webp" alt="Этап «Переданы»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Этап «Переданы»</figcaption></figure><figure style="margin:0"><img src="29-zakazy-vydany.webp" alt="Этап «Выданы»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Этап «Выданы»</figcaption></figure><figure style="margin:0"><img src="30-zakazy-arhiv.webp" alt="Архив: завершённые и отменённые" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Архив: завершённые и отменённые</figcaption></figure></div>


## 4. Промокод на раздел каталога

1. «≡» → «Промокоды» → «+ Новый промокод».
2. «Код» – латиница и цифры, например WINTER20. Его вводит покупатель в корзине.
3. «Название» – для себя, покупатель не видит.
4. «Скидка» – число и рядом «%» или «₽».
5. «На что» – «На товары» или «На доставку».
6. По желанию: минимальная сумма заказа, сколько раз всего можно применить, даты «Действует с» и «Действует по».
7. «На какие товары» – три варианта: «Все товары», «Разделы каталога», «Выбранные товары». Для раздела выбрать второй.
8. Появится список разделов – отметить нужные галочками.
9. Галочки ниже: «Не действует на товары со скидкой», «Если заказ отменён – промокод можно использовать снова», «Включён».
10. «Сохранить». Промокод работает сразу.

Правила для всех промокодов: один промокод в заказе; один покупатель – один раз; вместе с оплатой баллами нельзя.

На экранах видна ошибка № 5: в тёмной теме форма белая, подписей у переключателей и галочек не разобрать. В светлой теме форму не снимал.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="09-promokody.webp" alt="Промокоды: кнопка «+ Новый промокод»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Промокоды: кнопка «+ Новый промокод»</figcaption></figure><figure style="margin:0"><img src="35-promo-novyy-1.webp" alt="Код, название, скидка, на что" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Код, название, скидка, на что</figcaption></figure><figure style="margin:0"><img src="35-promo-novyy-2.webp" alt="Лимиты, даты, «На какие товары»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Лимиты, даты, «На какие товары»</figcaption></figure><figure style="margin:0"><img src="36-promo-razdely-2.webp" alt="Выбраны «Разделы каталога» – список разделов" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Выбраны «Разделы каталога» – список разделов</figcaption></figure><figure style="margin:0"><img src="36-promo-razdely-3.webp" alt="Галочки и правила" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Галочки и правила</figcaption></figure><figure style="margin:0"><img src="36-promo-razdely-4.webp" alt="«Отмена» и «Сохранить»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">«Отмена» и «Сохранить»</figcaption></figure></div>


## 5. Добавить товар

1. «Товары» → «+ Добавить товар».
2. Вкладка «Основное»: название, цена, старая цена (если нужна скидка), вид товара, цвет, наличие, описание. Номер товара присвоится сам.
3. «Фото»: первое фото – обложка. Порядок меняется стрелками, лишнее – крестиком.
4. «Разделы»: отметить, где товар показывается. Товар может быть в нескольких разделах.
5. «Варианты»: размеры, у каждого своя цена и старая цена.
6. «Размеры и вес»: для расчёта доставки, можно не заполнять.
7. «SEO»: можно не заполнять – заголовок и описание соберутся сами.
8. Переключатель «Опубликован» сверху: включён – товар виден на сайте.
9. «Сохранить». На сайте товар появится через 1–2 минуты.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="03-tovary-1.webp" alt="Товары: поиск, порядок, «+ Добавить товар»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Товары: поиск, порядок, «+ Добавить товар»</figcaption></figure><figure style="margin:0"><img src="21-novyy-tovar.webp" alt="Новый товар, вкладка «Основное»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Новый товар, вкладка «Основное»</figcaption></figure><figure style="margin:0"><img src="20-tovar-2.webp" alt="Фото: первое – обложка" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Фото: первое – обложка</figcaption></figure><figure style="margin:0"><img src="20-tovar-3.webp" alt="Разделы" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Разделы</figcaption></figure><figure style="margin:0"><img src="20-tovar-4.webp" alt="Варианты: размеры и цены" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Варианты: размеры и цены</figcaption></figure><figure style="margin:0"><img src="20-tovar-5.webp" alt="Размеры и вес" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Размеры и вес</figcaption></figure><figure style="margin:0"><img src="20-tovar-6.webp" alt="SEO" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">SEO</figcaption></figure></div>


## 6. Изменить или удалить товар

1. «Товары» → найти по названию или номеру → нажать на товар.
2. Поправить нужную вкладку → «Сохранить».
3. Внизу окна: «Удалить товар», «Копировать товар», «Открыть на сайте».

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="20-tovar-1.webp" alt="Окно товара" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Окно товара</figcaption></figure><figure style="margin:0"><img src="20-tovar-9-podval.webp" alt="Низ окна: удалить, копировать, открыть на сайте" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Низ окна: удалить, копировать, открыть на сайте</figcaption></figure></div>


## 7. Скопировать товар

1. Открыть товар → внизу «Копировать товар». Или отметить один товар галочкой в списке → «Копировать товар» в панели.
2. Копия встаёт сразу за оригиналом, в названии «(копия)», со всеми фото, размерами и разделами.
3. Копия создаётся скрытой. Поправить → включить «Опубликован» → «Сохранить».

## 8. Скрыть товар, добавить в раздел, поменять порядок

1. Отметить товары галочками слева.
2. Появится панель «Выбрано»: «Скрыть с сайта», «Показать на сайте», «Добавить в раздел…», «+ Новый раздел из выбранных».
3. Порядок в каталоге: стрелки ↑ ↓ или «Наверх» у товара, потом «Сохранить порядок».
4. «Импорт CSV» и «Экспорт CSV» – товары таблицей.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="22-vybor-tovara.webp" alt="Панель «Выбрано»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Панель «Выбрано»</figcaption></figure><figure style="margin:0"><img src="03-tovary-2.webp" alt="Список: стрелки порядка и «Наверх»" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Список: стрелки порядка и «Наверх»</figcaption></figure></div>


## 9. Страницы сайта

1. «≡» → «Страницы».
2. Список всех страниц сайта: главная, разделы каталога, статьи блога, информация.
3. Фильтр сверху: «Все», «Разделы», «Товары», «Информация». Поиск по названию или адресу.
4. У каждой страницы – заходы и продажи. «Открыть сайт» – посмотреть вживую.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="02-stranitsy-1.webp" alt="Страницы: фильтр и разделы" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Страницы: фильтр и разделы</figcaption></figure><figure style="margin:0"><img src="02-stranitsy-2.webp" alt="Разделы и блог" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Разделы и блог</figcaption></figure><figure style="margin:0"><img src="02-stranitsy-3.webp" alt="Статьи: название сжато – № 10" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Статьи: название сжато – № 10</figcaption></figure></div>


## 10. Заявки

1. Значок «Заявки» внизу.
2. Вид – «Доска» (этапы колонками) или «Списком».
3. Поиск по номеру, имени, телефону. Фильтр «Любой вход» – откуда пришла заявка. «CSV» – выгрузка.
4. Нажать на заявку – карточка: кто, телефон, что хотел, откуда пришёл, сумма.
5. На доске карточку можно перетащить в другой этап.
6. «Оплаты и возвраты» сейчас открывает магазин отдельной вкладкой без пути назад – ошибка № 1. В заказы идти значком «Заказы» внизу.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="04-zayavki-1.webp" alt="Заявки доской: вторая колонка за краем – № 9" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Заявки доской: вторая колонка за краем – № 9</figcaption></figure><figure style="margin:0"><img src="24-zayavki-spisok-1.webp" alt="Заявки списком: таблица обрезана – № 8" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Заявки списком: таблица обрезана – № 8</figcaption></figure><figure style="margin:0"><img src="25-zayavka-kartochka.webp" alt="Карточка заявки" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Карточка заявки</figcaption></figure></div>


## 11. Продажи

1. Значок «Продажи» внизу.
2. Сверху выручка за период, переключатель «Неделя / Месяц».
3. Ниже: заказы, средний чек, конверсия из визитов, отменённые.
4. «Выручка по дням», «Путь заказа» – сколько дошло до каждого этапа.
5. «Последние заказы» – нажать на строку, раскроется состав. «Что покупают» и «Города».
6. В самом низу таблица всех продаж с поиском и фильтром по статусу.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="05-prodazhi-1.webp" alt="Выручка и период" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Выручка и период</figcaption></figure><figure style="margin:0"><img src="05-prodazhi-2.webp" alt="Отменённые, выручка по дням" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Отменённые, выручка по дням</figcaption></figure><figure style="margin:0"><img src="05-prodazhi-3.webp" alt="Путь заказа, последние заказы" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Путь заказа, последние заказы</figcaption></figure><figure style="margin:0"><img src="05-prodazhi-4.webp" alt="Что покупают, города" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Что покупают, города</figcaption></figure><figure style="margin:0"><img src="05-prodazhi-5.webp" alt="Счётчики и таблица продаж" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Счётчики и таблица продаж</figcaption></figure><figure style="margin:0"><img src="05-prodazhi-6.webp" alt="Таблица обрезана справа – № 8" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Таблица обрезана справа – № 8</figcaption></figure><figure style="margin:0"><img src="26-prodazha-kartochka.webp" alt="Карточка продажи" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Карточка продажи</figcaption></figure></div>


## 12. Клиенты

1. «≡» → «Клиенты».
2. Счётчики: всего, активных, заблокированных, новых. Поиск по имени, почте, телефону, номеру.
3. Нажать на клиента – карточка: профиль, адреса, согласия, журнал действий.
4. Адрес скрыт; «Показать адрес целиком» – показ записывается в журнал.
5. Клиент просит удалить данные – блок «Обезличить»: дата запроса, номер клиента для подтверждения, кнопка.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="08-klienty.webp" alt="Клиенты: счётчики и список" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Клиенты: счётчики и список</figcaption></figure><figure style="margin:0"><img src="33-klient-kartochka.webp" alt="Карточка: профиль, адреса, согласия" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Карточка: профиль, адреса, согласия</figcaption></figure><figure style="margin:0"><img src="34-klient-kartochka-niz.webp" alt="Обезличивание и журнал" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Обезличивание и журнал</figcaption></figure></div>


## 13. Лояльность: бонусы и статусы

1. «≡» → «Лояльность».
2. «Бонусы»: какую долю заказа можно оплатить баллами и сколько баллов за регистрацию.
3. «Статусы»: Silver, Gold, Black – порог покупок и процент баллов с заказа. «+ Добавить статус».
4. «Скидка за сумму заказа»: пороги и процент. «+ Добавить порог».
5. «Заказы»: сколько дней ждать оплату, через сколько дней после доставки начислять баллы, через сколько дней этапы меняются сами.
6. «Сохранить». Новые правила действуют на новые заказы.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="10-loyalnost-1.webp" alt="Бонусы" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Бонусы</figcaption></figure><figure style="margin:0"><img src="10-loyalnost-2.webp" alt="Статусы и скидка за сумму" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Статусы и скидка за сумму</figcaption></figure><figure style="margin:0"><img src="10-loyalnost-3.webp" alt="Сроки заказов" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Сроки заказов</figcaption></figure></div>


## 14. Метрика

1. «≡» → «Метрика». Только смотреть, менять нечего.
2. «Показатели» или «Сравнение»; период – неделя, месяц, квартал, год. «Обновить» – снять свежие данные.
3. Сверху вниз: заказы и заявки, продажи и выручка, визиты; целевые действия; каналы; визиты из поиска; страницы входа; цели по источникам; Яндекс Вебмастер и Google Search Console.

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin:14px 0 22px"><figure style="margin:0"><img src="06-metrika-1.webp" alt="Показатели и период" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Показатели и период</figcaption></figure><figure style="margin:0"><img src="06-metrika-2.webp" alt="Целевые действия, каналы" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Целевые действия, каналы</figcaption></figure><figure style="margin:0"><img src="06-metrika-3.webp" alt="Каналы, визиты из поиска" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Каналы, визиты из поиска</figcaption></figure><figure style="margin:0"><img src="06-metrika-4.webp" alt="Страницы входа, цели по источникам" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Страницы входа, цели по источникам</figcaption></figure><figure style="margin:0"><img src="06-metrika-5.webp" alt="Яндекс и Google" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Яндекс и Google</figcaption></figure><figure style="margin:0"><img src="06-metrika-6.webp" alt="Запросы" width="390" height="844"><figcaption style="font-size:13px;line-height:1.35;margin-top:6px;opacity:.8">Запросы</figcaption></figure></div>


## Что проверил

- Причина тупика найдена в коде: три ссылки на отдельный адрес магазина, все в новой вкладке.
- Все разделы открыты на боевой админке с экрана телефона; горизонтальной прокрутки всей страницы нет ни в одном.
- Каждый экран перед публикацией просмотрен: личных данных и сумм на них нет.
- В админке ничего не менял. Промокод WINTER20 вводил в форму для снимка и не сохранял – список промокодов пуст.

## Нужно от тебя

1. Номера из таблицы, которые правим.
2. Нужен ли ручной заказ (пункт 6) – это самая большая работа.
3. Старый вопрос: вход владельца в «Заказы» – вариант А или Б.

## Что раскрыть

- Как устроен ручной заказ и что в него входит.
- Почему кнопка ведёт на отдельный адрес магазина.
- Как будут выглядеть заявки и продажи карточками.
