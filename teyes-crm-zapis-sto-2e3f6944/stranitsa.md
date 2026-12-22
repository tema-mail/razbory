# Запись машины из CRM в Учёт СТО: три варианта

**Главное:** советую вариант А. Менеджер прямо в разговоре видит свободные окна постов из Учёта СТО и одной кнопкой записывает машину. Запись живёт в одном месте – в Учёте СТО, где её видят мастера. Около 12 часов работы, ≈ 12 000 ₽ по нашей ставке.

<style>
.mk{border:1px solid var(--ln);border-radius:12px;padding:14px;margin:12px 0 20px;background:rgba(0,86,83,.04);font-size:14px}
.mk h4{margin:0 0 8px;font-size:15px}
.mk .row.ok,.mk .row.warn{display:flex}
.mk .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}
.mk .chip{border:1px solid var(--ln);border-radius:999px;padding:3px 10px}
.mk .chip.on{background:#005653;color:#fff;border-color:#005653}
.mk .slot{border-radius:8px;padding:4px 10px;background:#2e9e5b;color:#fff}
.mk .busy{border-radius:8px;padding:4px 10px;background:rgba(127,127,127,.25);text-decoration:line-through}
.mk .post{width:92px;font-weight:600}
.mk .btn{display:inline-block;background:#005653;color:#fff;border-radius:8px;padding:6px 14px;font-weight:600}
.mk .ok{border-left:4px solid #2e9e5b;padding:6px 10px;background:rgba(46,158,91,.1);border-radius:6px}
.mk .warn{border-left:4px solid #e0712c;padding:6px 10px;background:rgba(224,113,44,.12);border-radius:6px}
.mk .frame{display:block;margin:8px 0;border:2px dashed var(--ln);border-radius:8px;padding:30px 10px;text-align:center;opacity:.8}
.mk .two{display:grid;grid-template-columns:1fr 40px 1fr;gap:8px;align-items:center}
@media (max-width:600px){.mk .two{grid-template-columns:1fr}.mk .post{width:auto}}
</style>

## Вариант А – свободные окна прямо в CRM (советую)

<section class="mk">
<h4>CRM · разговор с Игорем · блок «Запись в сервис»</h4>
<span class="row"><span class="chip">Сегодня</span><span class="chip on">Ср 23.12</span><span class="chip">Чт 24.12</span><span class="chip">Пт 25.12</span> · работа: <b>сигнализация, ~4 ч</b></span>
<span class="row"><span class="post">Пост 1</span><span class="busy">09:00</span><span class="slot">13:00</span><span class="slot">15:00</span></span>
<span class="row"><span class="post">Пост 2</span><span class="slot">10:00</span><span class="busy">14:00</span></span>
<span class="row"><span class="post">Пост 3</span><span class="busy">весь день занят</span></span>
<span class="row"><span class="btn">Записать: Пост 2, Ср 23.12, 10:00–14:00</span></span>
<span class="row ok">✓ Записан в Учёт СТО: <b>ЗР-812</b>, мастер Денис · открыть в Учёте СТО → · клиенту – «записали» с адресом</span>
</section>

- **Как работает:** CRM спрашивает у Учёта СТО свободные окна по постам с учётом длительности работы. Менеджер нажимает окно, и в Учёте СТО появляется запись с клиентом, телефоном, машиной и работой. В CRM остаётся ссылка на запись. Перенос и отмена – тоже из CRM.
- **Плюсы:** одно расписание на всех, мастера видят запись сразу, двойной записи на один пост не будет – окно проверяется в момент нажатия.
- **Минусы:** нужно доработать обе программы: в Учёте СТО – выдача окон и создание записи по ключу, в CRM – блок записи.
- **Срок и цена:** ≈ 12 часов, ≈ 12 000 ₽.

## Вариант Б – сетка Учёта СТО окном внутри CRM

<section class="mk">
<h4>CRM · разговор с Игорем · кнопка «Записать в СТО»</h4>
<span class="row"><span class="btn">Записать в СТО</span> → открывается окно</span>
<span class="frame">здесь – сетка записи Учёта СТО (посты × часы), как вы её видите сейчас;<br>клиент, телефон и машина уже подставлены в форму новой записи</span>
<span class="row warn">Запись сделана в окне, но CRM о ней не знает: стадия «Записан» и «записали» клиенту – руками</span>
</section>

- **Плюсы:** быстро, менеджер видит ту же сетку, что мастера.
- **Минусы:** CRM не знает, записан ли клиент, – нет стадии, напоминаний и отчёта по записям; второй вход в Учёт СТО у каждого менеджера; на телефоне сетка тесная.
- **Срок и цена:** ≈ 4 часа, ≈ 4 000 ₽.

## Вариант В – своя запись в CRM и копия в Учёт СТО

<section class="mk">
<h4>Два расписания и обмен между ними</h4>
<span class="two"><span class="frame">запись в CRM<br>(посты, окна)</span><b style="text-align:center">⇄</b><span class="frame">запись в Учёте СТО<br>(посты, мастера)</span></span>
<span class="row warn">Мастер передвинул машину в Учёте СТО, менеджер в ту же минуту записал другую в CRM – обе на одно время</span>
</section>

- **Плюсы:** CRM работает, даже если Учёт СТО недоступен.
- **Минусы:** два расписания расходятся, нужна сверка и разбор конфликтов; дороже и хрупче.
- **Срок и цена:** ≈ 18 часов, ≈ 18 000 ₽. Не советую.

## Сравнение

| | А. Окна в CRM | Б. Окно Учёта СТО | В. Два расписания |
|---|---|---|---|
| Свободное видно в CRM | да | да, в окне | да |
| CRM знает о записи (стадия, напоминания) | да | нет | да |
| Двойная запись на пост | исключена | исключена | возможна |
| Второй вход для менеджера | не нужен | нужен | не нужен |
| Срок / цена | ≈ 12 ч / ≈ 12 000 ₽ | ≈ 4 ч / ≈ 4 000 ₽ | ≈ 18 ч / ≈ 18 000 ₽ |

## Что раскрыть
- Как CRM узнаёт длительность работы: из услуги («усл_сигнализация» ≈ 4 ч) или менеджер выбирает сам.
- Что уходит клиенту после записи и накануне – уже есть в автосообщениях CRM.

## Нужно от вас
- Выбрать вариант: А, Б или В.
- Если А: брать длительность из услуги или выбирать руками, и сколько у вас постов в работе.
