# Сквозная снова в работе: сторона Учёта готова к слиянию, дальше – три твоих решения

Очередь событий из Учёта в CRM подтянута к свежей программе, проверена и ждёт твоего слова на слияние. Воронка по каналам пока пустая по одной причине: CRM не передаёт в Учёт номер заявки и канал – это 15 минут работы после твоего слова в чате CRM TEYES. По двум вопросам ниже нужен выбор буквами, мой совет – **1А 2А**.

<style>
.rq{background:var(--card);border:1px solid var(--ln);border-radius:14px;padding:16px;margin:18px 0}
.rq h3{margin:0 0 4px;font-size:20px}.rq .why{color:var(--mut);margin:0 0 12px;font-size:15px}
.ro{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
@media(max-width:760px){.ro{grid-template-columns:1fr}}
.op{border:1px solid var(--ln);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;position:relative}
.op.rec{border:2px solid #2fb39a}.op .tag{position:absolute;top:-10px;right:10px;background:#2fb39a;color:#04201c;font-size:12px;font-weight:700;padding:2px 8px;border-radius:20px}
.op b.l{font-size:18px}.op .t{font-size:14.5px;line-height:1.4}.op .pr{font-size:13px;color:var(--mut);border-top:1px dashed var(--ln);padding-top:6px}
.m{height:214px;position:relative;overflow:hidden;border-radius:10px;background:#00413f;color:#eaf4f2;font:12px/1.35 -apple-system,system-ui,sans-serif;padding:10px}
.m .cap{color:rgba(255,255,255,.55);font-size:11px;margin-bottom:4px}
.m .card{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:6px 8px;margin:5px 0}
.m .ok{color:#8ff0c8}.m .red{color:#ff9a8a}.m .gr{color:rgba(255,255,255,.55)}
.m .pill{display:inline-block;border-radius:20px;padding:1px 8px;font-size:11px;font-weight:700;background:#d9f26a;color:#0b2a22}
.m .pill.g{background:rgba(255,255,255,.18);color:#eaf4f2}
.m .inp{display:inline-block;border:1px solid rgba(255,255,255,.45);border-radius:6px;padding:1px 8px;min-width:74px;background:rgba(255,255,255,.06)}
.a6{animation-duration:6s;animation-iteration-count:infinite;animation-fill-mode:both}
@media(prefers-reduced-motion:reduce){.a6{animation:none!important}}
@keyframes s1{0%,28%{opacity:1}36%,100%{opacity:.35}}
@keyframes s2{0%,30%{opacity:0;transform:translateY(6px)}40%,100%{opacity:1;transform:none}}
@keyframes s3{0%,58%{opacity:0;transform:translateY(6px)}68%,100%{opacity:1;transform:none}}
@keyframes gone{0%,40%{opacity:1;transform:none}60%,100%{opacity:0;transform:translateX(30px)}}
@keyframes hide{0%,55%{max-height:40px;opacity:1}70%,100%{max-height:0;opacity:0;padding:0;margin:0;border-width:0}}
</style>

## Где стоит сквозная

| Звено | Состояние | Что держит |
|---|---|---|
| Учёт принимает номер заявки и канал в записи и заказ-наряде, считает «повторный» | в бою с 23.12 | – |
| CRM передаёт номер заявки и канал при «Записать в сервис» | нет | твоё слово «делаем сквозную» в чате CRM TEYES, 15 минут работы |
| Очередь событий Учёт → CRM: записан, приехал, оплатил, отказ | в ветке, проверена, в бой не выложена | твоё слово на слияние и выкладку |
| CRM принимает события и сама двигает сделку | нет, ≈16 ч у чата CRM TEYES | ответы на вопросы 1 и 2 ниже |
| Раздел «Аналитика» в Учёте: воронка по каналам, выручка и маржа канала, менеджеры, приёмщики и мастера, повторные | нет, ≈44 ч в этом чате | ничего, начинаю следующим шагом |
| Переходы с сайта в заявку | нет, ≈8 ч | после приёма событий |
| Расходы Яндекс Бизнеса и окупаемость канала | нет, ≈26 ч | после раздела «Аналитика» |

В бою на 28.12 живой клиент путём «CRM → Учёт» ещё не проходил: записей из CRM 0, канал не указан ни у одного из 745 заказ-нарядов. Пока CRM не передаёт номер заявки и канал, раздел «Аналитика» покажет выручку и повторных, но не воронку по каналам.

## Что сделано сегодня

- **Ветка очереди подтянута к свежей программе – трижды за день.** Сначала к ней добавились 14 коммитов (кабинет мастера, работы из видео), потом акт приёма автомобиля и его вторая правка, которые чат CRM TEYES сегодня влил в основную программу и выложил в бой. Конфликты были только в строке подключения модулей и в документах. Тестов 52, все проходят.
- **Закрыт техдолг ветки – потолок очереди.** Пока отправка в CRM выключена, события старше 90 дней, которые ни разу не отправлялись, ночью удаляются. Без этого таблица росла бы без предела. Чат CRM TEYES согласен: при включении отправки придут события не старше 90 дней, более раннее CRM возьмёт ночной сверкой.
- **Проверен второй пункт техдолга.** Записи уведомлений мастерам идут под общим замком базы – это уже исправлено в основной программе, очереди оно больше не мешает.
- **Правку до коммита проверил независимый проверяющий.** Поведение верное: порог ровно 90 дней, свежие и уже отправлявшиеся события не трогаются, 4 потока по 40 сохранений дали 160 документов и 160 событий без потерь. Два устаревших текста и две дыры в тесте исправлены; три намеренные поломки условия тест теперь ловит.
- **Два чата договорились, как делить репозиторий Учёта.** У каждого своя ветка и своя рабочая копия; перед слиянием и перед выкладкой – сообщение второму чату; выкладка только из чистой основной ветки.

Чего не сделано: очередь в основную программу не слита и в бой не выложена, отправка событий выключена. Ветка лежит на GitHub: это сегодняшняя основная программа с актом приёма плюс очередь. Сторож, который предупредит о застрявших событиях, не сделан – он нужен до включения отправки.

## Выбери буквы

Оба вопроса – про сторону CRM, но без ответов приём событий не начать. Цена – оценка в часах, себестоимость по 1 000 ₽ за час; точную скажет чат CRM TEYES.

<div markdown="0" class="rq">
<h3>1. Клиент приехал без заявки в CRM – что CRM делает с «приехал» и «оплатил»</h3>
<p class="why">Позвонил сам или пришёл с улицы, приёмщик записал его прямо в Учёте. Номера заявки у такого заказ-наряда нет.</p>
<div markdown="0" class="ro">
<div markdown="0" class="op rec"><span class="tag">совет</span><b class="l">А</b>
<div markdown="0" class="m"><div markdown="0" class="cap">Учёт → CRM</div>
<div markdown="0" class="card a6" style="animation-name:s1">ЗН-812 оплачен · 14 500 ₽</div>
<div markdown="0" class="card a6" style="animation-name:s2"><span class="gr">поиск сделки по тел. …30-40 за 90 дней</span></div>
<div markdown="0" class="card a6" style="animation-name:s3">Сделка № 31 → <span class="pill">Оплачено</span> <span class="ok">14 500 ₽</span><br><span class="gr">нет сделки – строка «без заявки»</span></div></div>
<div markdown="0" class="t">Ищем сделку по телефону за 90 дней. Нашлась – двигаем её. Нет – сделку не заводим, выручка идёт в аналитику строкой «без заявки».</div>
<div markdown="0" class="pr">входит в приём событий ≈16 ч · себестоимость ≈16 тыс. ₽</div></div>
<div markdown="0" class="op"><b class="l">Б</b>
<div markdown="0" class="m"><div markdown="0" class="cap">Учёт → CRM</div>
<div markdown="0" class="card a6" style="animation-name:s1">ЗН-812 оплачен · 14 500 ₽</div>
<div markdown="0" class="card a6" style="animation-name:s2">новая сделка № 58 <span class="pill g">из Учёта</span></div>
<div markdown="0" class="card a6" style="animation-name:s3">Сделка № 58 → <span class="pill">Оплачено</span> <span class="ok">14 500 ₽</span></div></div>
<div markdown="0" class="t">На каждый такой заказ-наряд CRM заводит новую сделку. Воронка CRM полная, но у менеджеров появятся карточки, с которыми они не говорили.</div>
<div markdown="0" class="pr">≈19 ч · себестоимость ≈19 тыс. ₽</div></div>
<div markdown="0" class="op"><b class="l">В</b>
<div markdown="0" class="m"><div markdown="0" class="cap">Учёт → CRM</div>
<div markdown="0" class="card a6" style="animation-name:gone">ЗН-812 оплачен · 14 500 ₽</div>
<div markdown="0" class="card a6" style="animation-name:s3"><span class="red">пропущено: заявки нет</span><br><span class="gr">в CRM этой выручки не видно</span></div></div>
<div markdown="0" class="t">События без заявки CRM не берёт. Дешевле всего, но повторный клиент, который позвонил сам, в CRM останется «Записан» навсегда.</div>
<div markdown="0" class="pr">≈14 ч · себестоимость ≈14 тыс. ₽</div></div>
</div></div>

<div markdown="0" class="rq">
<h3>2. Поле «Оплата, ₽» в сделке CRM, которое менеджер заполняет руками</h3>
<p class="why">Когда оплата начнёт приходить из Учёта сама, ручное поле даст вторую сумму по той же сделке.</p>
<div markdown="0" class="ro">
<div markdown="0" class="op rec"><span class="tag">совет</span><b class="l">А</b>
<div markdown="0" class="m"><div markdown="0" class="cap">Карточка сделки</div>
<div markdown="0" class="card a6" style="animation-name:hide;overflow:hidden">Оплата, ₽ <span class="inp">15 000</span> <span class="gr">руками</span></div>
<div markdown="0" class="card a6" style="animation-name:s3">Оплата <span class="ok">14 500 ₽</span> <span class="pill g">из Учёта</span></div>
<div markdown="0" class="card"><span class="gr">после проверки на живых заказах ручное поле скрыто</span></div></div>
<div markdown="0" class="t">Оставить, пока оплата из Учёта не проверена на живых заказах. После проверки скрыть.</div>
<div markdown="0" class="pr">сейчас 0 ч · потом ≈1 ч, себестоимость ≈1 тыс. ₽</div></div>
<div markdown="0" class="op"><b class="l">Б</b>
<div markdown="0" class="m"><div markdown="0" class="cap">Карточка сделки</div>
<div markdown="0" class="card a6" style="animation-name:gone">Оплата, ₽ <span class="inp">15 000</span> <span class="gr">руками</span></div>
<div markdown="0" class="card a6" style="animation-name:s3">Оплата <span class="red">–</span><br><span class="gr">пока события не идут, суммы в сделке нет</span></div></div>
<div markdown="0" class="t">Убрать поле сразу. До запуска приёма событий сделки останутся без суммы.</div>
<div markdown="0" class="pr">≈1 ч · себестоимость ≈1 тыс. ₽</div></div>
<div markdown="0" class="op"><b class="l">В</b>
<div markdown="0" class="m"><div markdown="0" class="cap">Карточка сделки</div>
<div markdown="0" class="card">Оплата, ₽ <span class="inp">15 000</span> <span class="gr">руками</span></div>
<div markdown="0" class="card a6" style="animation-name:s2">Оплата <span class="ok">14 500 ₽</span> <span class="pill g">из Учёта</span></div>
<div markdown="0" class="card a6" style="animation-name:s3"><span class="red">две суммы по одной сделке</span></div></div>
<div markdown="0" class="t">Оставить оба поля навсегда как запасной ввод. В отчётах придётся решать, какой сумме верить.</div>
<div markdown="0" class="pr">0 ч</div></div>
</div></div>

Третий вопрос – как делить TEYES и EV в одной CRM – уже нарисован чатом CRM TEYES тремя вариантами: https://tema-mail.github.io/razbory/crm-teyes-ev-varianty-eba48400/ . Сейчас все 22 сделки в CRM – EV Sibir, каналы TEYES к CRM не подключены, поэтому «только TEYES» в аналитике CRM даст пусто.

## Нужно от тебя

1. В чате CRM TEYES сказать «делаем сквозную» – тогда CRM начнёт передавать номер заявки и канал при записи в сервис (15 минут работы), и воронка по каналам начнёт наполняться с первой же записи.
2. Буквы по вопросам 1 и 2 (мой совет – 1А 2А) и букву по разделению TEYES и EV на странице чата CRM TEYES.
3. Слово на слияние ветки очереди в основную программу и выкладку в бой. Отправка событий при этом остаётся выключенной: CRM их пока не принимает. Слияние нужно, чтобы ветка не отставала от программы: сегодня её пришлось подтягивать трижды. Акт приёма чат CRM TEYES сегодня уже выложил в бой по твоему слову; очередь пойдёт следующей выкладкой, из чистой основной ветки, с сообщением второму чату.

## Что раскрыть

- Как устроена очередь: событие пишется вместе с документом, повторы, «застряло», ночная сверка.
- Что покажет раздел «Аналитика» и в каком порядке его собирать.
- Что именно CRM должна передавать и принимать – контракт двух программ.
- Как два чата делят репозиторий Учёта и кто что выкладывает.
