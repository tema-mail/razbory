# Статьи 03–06.12: вышло 29, для картинок evolutioncar.by советую Gemini, GPT оставить запасным

За четыре дня вышло 24 статьи на evolutioncar.by и 5 на EV Sibir, все с картинками, каждая страница открывается. По расходу Gemini не тратит токенов вовсе, а GPT тратит около 270 тыс. токенов Codex на картинку. Зато GPT вдвое быстрее, а у Gemini в одном кадре из десяти оказалась чужая марка.

<div class="box"><b>Нужно от тебя:</b>
<ol>
<li>Картинки: согласен на схему «evolutioncar.by – Gemini, EV Sibir и запасной – GPT»? Или оставляем GPT везде.</li>
<li>Брать ли 135 задач ноябрьского плана в очередь (замер спроса Wordstat ≈ 5–15 ₽).</li>
<li>Добавлять ли событие Lead в пиксель Meta на заявку.</li>
</ol></div>

## Gemini или GPT: цифры

| | Gemini | GPT (Codex) |
|---|---|---|
| Картинок в замере | 10 (5 статей, 04.12) | 43 (03–06.12) |
| Токенов на картинку | 0 – рисует в браузере по подписке | 240–310 тыс. входа, из них ~88% из кэша; ответ ~1 тыс. |
| Время на картинку | ~50 с рисует + 3 мин паузы против лимита = ~3,5 мин | ~1,7–1,9 мин |
| Лимит | до 15 картинок в день | общий с подпиской Codex |
| Брак, замеченный глазами | 1 из 10: в статье про Deepal S07 нарисован Renault со значком | 0 в просмотренных кадрах; 06.12 один раз завис на 10 мин |

Слева сверху – Gemini (Deepal S07, вместо него Renault), справа сверху – Gemini (тепловой насос), снизу – GPT (Tesla Model Y и Zeekr 9X). Номера размыты везде.

![Сравнение картинок: сверху Gemini, снизу GPT](sravnenie.webp)

Тексты пишет Claude, и его расход от способа картинок не зависит: 15–37 тыс. токенов ответа на статью, почти весь вход из кэша.

| Пачка | Статей | Claude: ответ | Claude: чтение кэша | Codex: вход |
|---|---|---|---|---|
| 04.12, картинки Gemini | 5 | 135 тыс. | 11,5 млн | 0 |
| 04.12, картинки GPT | 4 | 147 тыс. | 11,0 млн | 2,46 млн (8 картинок) |
| 05.12, 06:00 | 5 | 135 тыс. | 10,5 млн | 2,42 млн (10 картинок) |
| 06.12, evolutioncar.by | 5 | 117 тыс. | 9,0 млн | 2,64 млн (10 картинок) |
| 06.12, EV Sibir | 5 | 77 тыс. | 6,6 млн | 1,53 млн (5 картинок) |

Предложение: evolutioncar.by – 10 картинок в день на Gemini, это помещается в лимит 15. EV Sibir (5 картинок) и все сбои – на GPT. Gemini-кадры перед выкладкой проверять на чужие значки.

## evolutioncar.by – 24 статьи

**03.12 (картинки GPT)**
- [Geely Boyue L: рестайлинги, китайские комплектации и что везти в Минск](https://evolutioncar.by/blog/geely-boyue-l-komplektacii/) – спрос 1 774
- [Kia Sorento дизель: 2.2 или 2.5, расход, надёжность](https://evolutioncar.by/blog/kia-sorento-dizel/) – 597

**04.12 – картинки Gemini**
- [Датчик давления в шинах: как работает TPMS](https://evolutioncar.by/blog/datchik-davleniya-v-shinah/) – 7 768
- [Тепловой насос в электромобиле](https://evolutioncar.by/blog/teplovoy-nasos-v-elektromobile/) – 4 767
- [Запас хода электромобиля: CLTC в реальные километры](https://evolutioncar.by/blog/zapas-hoda-elektromobilya/) – 2 201
- [Deepal S07: электро или с расширителем, цена в Минске](https://evolutioncar.by/blog/deepal-s07-versii-i-cena/) – 1 609
- [Hyundai Palisade: поколения, дизель 2.2 и пригон из Кореи](https://evolutioncar.by/blog/hyundai-palisade-pokoleniya/) – 1 580

**04.12 – картинки GPT**
- [Рекуперация в электромобиле и гибриде](https://evolutioncar.by/blog/rekuperaciya-v-elektromobile/) – 1 188
- [Tesla Model Y: версии и запас хода зимой](https://evolutioncar.by/blog/tesla-model-y-versii-i-zapas-hoda/) – 911
- [Zeekr 001: дорестайлинг и рестайлинг](https://evolutioncar.by/blog/zeekr-001-restayling-i-komplektacii/) – 831
- [Датчики давления шин Equinox из США: 315 МГц](https://evolutioncar.by/blog/datchiki-davleniya-shin-chevrolet-equinox/) – 660

**05.12 (картинки GPT)**
- [BYD Sea Lion 05, 06 и 07](https://evolutioncar.by/blog/byd-sea-lion-05-06-07/) – 1 088
- [Geely Galaxy E5 и EX5: реальный запас хода](https://evolutioncar.by/blog/geely-galaxy-e5-i-ex5-zapas-hoda/) – 638
- [BYD Tang: поколения, Tang L и Great Tang](https://evolutioncar.by/blog/byd-tang-pokoleniya-i-versii/) – 621
- [BYD Seal, Seal 05, 06 и 07: EV или DM-i](https://evolutioncar.by/blog/byd-seal-05-06-07/) – 596
- [Kia Mohave из Кореи: дизель 3.0 и пригон](https://evolutioncar.by/blog/kia-mohave-iz-korei/) – 503
- [Датчик давления в шинах Белджи и Geely](https://evolutioncar.by/blog/datchik-davleniya-v-shinah-belgee/) – 468
- [Xiaomi SU7 и YU7: версии и цена привоза](https://evolutioncar.by/blog/xiaomi-su7-i-yu7/) – 429
- [BYD Song L: DM-i или EV](https://evolutioncar.by/blog/byd-song-l-dm-i-ili-ev/) – 371

**06.12 (картинки GPT)**
- [Zeekr 9X: версии и цена с доставкой в Беларусь](https://evolutioncar.by/blog/zeekr-9x-versii-i-cena/) – 353
- [Avatr 07 или Avatr 11](https://evolutioncar.by/blog/avatr-07-ili-avatr-11/) – 327
- [Zeekr X: версии, запас хода, обновление 2026](https://evolutioncar.by/blog/zeekr-x-versii-i-zapas-hoda/) – 273
- [Как прописать датчики давления после переобувки](https://evolutioncar.by/blog/kak-propisat-datchiki-davleniya-v-shinah/) – 238
- [Leapmotor C11: EV и EREV, сервис и цена](https://evolutioncar.by/blog/leapmotor-c11-review/) – 226

Цифра справа – спрос Wordstat Беларусь в месяц по главному запросу.

## EV Sibir – 5 статей (06.12, первые с 13.11)

- [BYD Song Plus: как узнать версию DM-i или EV](https://evolutioncarservice.ru/blog/byd-song-plus-kakaya-versiya/) – 10 856
- [ZEEKR 7X в России: русификация, зарядка, запас хода](https://evolutioncarservice.ru/blog/zeekr-7x-v-rossii/) – 7 501
- [LiXiang L6: батарея и отличия от L7](https://evolutioncarservice.ru/blog/lixiang-l6-otlichiya-ot-l7/) – 6 908
- [BYD Seal, Seal 06, 05 и Seal U: электро или гибрид](https://evolutioncarservice.ru/blog/byd-seal-elektro-ili-gibrid/) – 6 302
- [WEY 07: какой это гибрид и как обслуживать](https://evolutioncarservice.ru/blog/wey-07-gibrid-i-to/) – 6 230

Спрос – Wordstat Россия в месяц.

## Что мешало и что починено

- **Лимит подписки Claude.** 05.12 тексты дважды вставали на лимите: из 11 догоняемых вышло 3. Лимит общий с рабочими чатами, поэтому выпуск идёт в 06:00, пока чаты молчат. Упавшая тема остаётся в очереди и не считается браком.
- **Зависшая картинка роняла весь выпуск.** 06.12 GPT завис на 10 мин, и 10 готовых текстов не вышли. Починено: зависание – одна неудачная попытка; у evolutioncar.by статья выходит без картинок, а картинки дорисовываются следом. В тот же день все 10 статей вышли.
- **Проверено:** все 29 страниц и их картинки отвечают 200 на боевых сайтах.
- **Ещё:** бот @ev_car_leads_bot шлёт заявки сайта и в группу «Продажи evolution car» (с 05.12, четвёртый получатель).

## Что раскрыть

- Как устроен выпуск: очередь по спросу → Claude пишет на claude-vps → картинки → проверка типов → выкладка со сверкой боевого коммита.
- Перенос автозапуска с мака в Завод AI сфера – записан техдолгом, пока работает с мака.
- Реестр EV Sibir не видит вышедшие статьи (пишет «вышло 0») – смежная ошибка, записана.
