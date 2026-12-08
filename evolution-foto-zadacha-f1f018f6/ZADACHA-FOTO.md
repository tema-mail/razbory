# Задача: фото первых экранов evolutioncarservice.com

Срез 08.12.2026. Рабочий документ – единственная актуальная версия задачи.
Правила сверены с кодом Клода (`proto/hero/` в репо), его чатом 01.12 и
указаниями Артёма из чата Кими 04–06.12.

**Какие файлы устарели**

| Файл | Что не так |
|---|---|
| `~/Downloads/ZADACHA-FOTO.md`, `~/Desktop/03ю.12/ZADACHA-FOTO.md` | версия до 01.12: машина описывается словами. Так выходили выдуманные машины. Не использовать |
| `ZADACHA-FOTO.md` в репо | метод верный (от образца), но в §2, §8а и §14 осталось «без шильдиков» – отменено Артёмом 04.12 |
| `proto/hero/zadacha-kimi-novye-modeli.md` в репо | список моделей верный; правило 4 «ни шильдиков» и сцена «мастер делает ТО» отменены 06.12: шильдик сохраняем, баннеры моделей без людей |
| `proto/hero/gen.py` в репо | в промте `Remove all badges`, судья бракует за значки, нет проверки ширины. До правки не запускать |
| `~/Downloads/Deford/PRAVILA-FOTO.md` | правила верные, остатки в нём устарели |
| `~/Downloads/Deford/gemini-hero/remaining-models/POLNY-OTCHET.md` | отчёт Кими на 07.12: верный по своим 116 моделям, четырёх моделей списка в нём нет |

## 1. Зачем

У каждой страницы сайта – своё фото первого экрана. Снимков под каждую модель
в фотобанке нет, поэтому фото генерируются.

30.11–01.12 машину описывали словами – модель рисовала выдуманные: Lixiang L6
не L6, на странице Lixiang минивэн. С 01.12 машине подают реальное фото.
Кими сделала по этому методу 323 кадра (04–07.12), работа остановлена 07.12
на «смотри Артём».

## 2. Правила

### 2.1. От Клода, 01.12 – из-за них машины стали настоящими

1. **Машина не описывается словами.** В генерацию подаётся реальное фото этой
   марки, модели и поколения. Нет образца – не рисуем, модель идёт в список
   «нет образца».
2. **Какой образец.** Снаружи, спереди-сбоку, целиком, не обрезан, не закрыт
   людьми и машинами, резкий, от 1200 px по ширине. Сначала фотобанк клиента,
   нет – Wikimedia Commons со свободной лицензией. Кадр из кандидатов выбирает
   Codex, сетку образцов один раз смотрит человек.
3. **Образец – входным изображением** (`codex exec -i`), не ссылкой в тексте.
   Обязательная часть промта, её не сокращать:

   ```text
   The car is the exact car from the attached reference photo. Reproduce this specific car model faithfully: identical body shape and proportions, roofline, headlights and daytime running lights, front bumper and grille, wheel design, mirrors and window line, same paint colour. Do not redesign, restyle or simplify the car. Only the surroundings, lighting and camera position change.
   ```

4. **Меняется только окружение.** Тёмный лофт-цех: красный кирпич, чёрные
   колонны и фермы, полированный бетон, синие двухстоечные подъёмники,
   тележки и стеллажи в расфокусе. Свет – тёплые лампы плюс холодный из высоких
   окон, оптика около 35 мм. Машина справа и целиком, с запасом от краёв.
   Левая треть пустая и тёмная – под заголовок.
5. **Проверяет судья, не Артём.** Отдельная модель получает образец и
   результат и отвечает: та же модель или «похожий класс». Сверяет силуэт,
   фары, бампер, окна, диски, зеркала и ручки. Проходит `same_model` ≥ 8 из 10,
   силуэт и фары обязательны, из остальных четырёх деталей – не больше одного
   промаха.
6. **Три попытки.** Провал – новый кадр. После трёх FAIL файл на сайте не
   меняется. Журнал OK / TRY / FAIL. Контроль Клода 01.12: выдуманный L6 –
   2/10, кадры от настоящих фото – 9–10/10.

### 2.2. От Артёма, 04–06.12 – поверх правил Клода; где расходятся, действует это

7. **Шильдик остаётся.** Штатный передний шильдик этой марки – как на образце.
   Не убирать и не заменять выдуманным. Правило Клода «Remove all badges»
   отменено 04.12: «почему ты шильдики убираешь? давай вернём, те, которые в
   оригиналах».
8. **Номерная рамка тёмная и пустая.** Без букв, цифр и логотипа Evolution
   (логотип отменён 04.12 – «везде сделано криво»).
9. **Ширина.** Кузов не сужен и не растянут: ширина, колёсная база и отношение
   ширины к высоте – как на образце (04.12: «Аватар ты вообще сузил»).
10. **Двери и капот закрыты.** Если открыты: у передней двери петли у А-стойки,
    ручка у B-стойки, открывается наружу; дверь на задних петлях – брак. У
    капота петли у лобового стекла.
11. **Без выдуманной техники.** Неизвестно, куда что подключается – не рисовать
    провода, шланги, разъёмы, снятые детали. По умолчанию мастер стоит рядом за
    ноутбуком на стойке, машина закрыта.
12. **Шаблон услуги.** Действия из матрицы услуг – подсказка, не обязанность.
    Берётся удачный принятый кадр: тот же мастер, поза, инструмент, свет и
    композиция – меняется только машина.
13. **Баннеры моделей – без людей.** Машина одна, двери и капот закрыты, без
    проводов, инструментов и разборки (06–07.12: «мне чисто авто надо где без
    людей»).
14. **Не перерисовывать готовое.** Принятое повторно не генерировать. Не больше
    трёх визуальных правок на модель. Технический отказ сервиса – не брак и не
    готовое фото.
15. **На сайт не ставить** без отдельного «да» Артёма: новые webp только
    локально и в Drive, каждые 20 штук, имена после загрузки перечитывать.

### 2.3. Сводный приёмочный критерий

Кадр принят, когда одновременно:

- та же модель: судья ≥ 8, силуэт и фары совпали;
- ширина кузова и колёсная база сохранены;
- шильдик штатный и на месте, лишних эмблем нет;
- рамка тёмная и пустая, ни текста, ни цифр, ни вывесок;
- машина целиком справа, левая треть свободна;
- если есть мастер – европеец со светлой кожей, чёрная форма, пять пальцев;
- двери, капот и действие механически верные, нет неподтверждённых проводов.

## 3. Технические требования

| Параметр | Значение |
|---|---|
| Формат | WebP, качество 85 |
| Размер | 1672 × 941 |
| Вес | ориентир 110–175 КБ |
| Баннер модели | `model-<brand>-<slug>.webp`, slug из таблицы §5.1 |
| Хаб марки | `brand-<brand>.webp` |
| Услуга × марка (старая серия) | `Марка_модель_Сервис_EV_BY.webp` в папке услуги |

Приведение к размеру: 1376 × 768 (Gemini) – кроп по центру до пропорции и
LANCZOS; 1671 × 941 (ChatGPT) – добрать 1 px без обрезки.

## 4. Что сделано – сверено по файлам 08.12.2026

Файлы Кими лежат в `~/Downloads/Deford/gemini-hero/`. На сайте не стоит ни
один новый файл, страницы новых моделей на сайте ещё не сделаны.

| Линия | Готово | Где |
|---|---|---|
| Машина без людей, старые 35 моделей реестра | 35 из 35 | `final/`, `next10/final/`, `next21/final/` |
| Услуга × марка с мастером, старые 11 марок | 164 из 176 | `services/<услуга>/final/`. Нет 12: sim-internet (11) и Zeekr 001 для parts – Артём 06.12: «не надо, поставим фото машины» |
| Баннеры новых моделей без людей | 125 из 227 | 118 с именем из списка и 7 под другими именами (§5.2). Очереди: 10 + 50 + 2 + 44 + 18 |
| Хабы 16 новых марок | 0 из 16 | §5.3 |
| Страницы новых моделей на сайте | 0 | в sitemap 280 адресов, новых марок нет |

Drive (папки Кими): модели – [новые 10](https://drive.google.com/drive/folders/1kuyGDAaayNdyUBPg8eiEIkUKpwRa9RAQ),
[волна 2, 50](https://drive.google.com/drive/folders/1zqzBkqmFV_CvZB7kwDrYKEQP8_YXwwIW),
[добавка 2](https://drive.google.com/drive/folders/1c9eJEr061hTEzB90jffF0_yc19EIScxM),
[недостающие 44](https://drive.google.com/drive/folders/1SOWFs2ii8DspNTlJysXSphGkZjz4irsY),
[остаток 18](https://drive.google.com/drive/folders/1Flh-9UugrHT6eSm4pwsHhEV-WE8PMfTQ).

## 5. Что осталось

### 5.1. Нарисовать 102 баннера моделей (без людей)

35 – исходник готов, 67 – сначала найти образец. Знак † – модели нет в очереди
Кими: её сверка закрыла их другой машиной (AITO M5 – кадром Seres 5, SL03 –
L07, Z9 GT – Z9, Qiyuan E07 – Deepal E07). Порядок – по спросу.

| № | Машина | Файл (без `model-` и `.webp`) | Искать образец | Спрос/мес | Исходник |
|---:|---|---|---|---:|---|
| 1 | AITO M5 † | `aito-m5` | AITO M5 | 40 | ищем |
| 2 | Deepal SL03 † | `deepal-sl03` | Deepal SL03 | 28 | ищем |
| 3 | MG Cyberster | `mg-cyberster` | MG Cyberster | 12 | готов |
| 4 | Moskvich 3e | `moskvich-3e` | Moskvich 3e | 12 | готов |
| 5 | BYD Seal 07 | `byd-seal-07` | BYD Seal 07 | 11 | готов |
| 6 | Haval Xiaolong Max | `haval-xiaolong-max` | Haval Xiaolong Max | 11 | готов |
| 7 | Dongfeng EX1 | `dongfeng-ex1` | Dongfeng EX1 | 11 | готов |
| 8 | Evolute i-Sky | `evolute-i-sky` | Evolute i-Sky | 11 | готов |
| 9 | Denza Z9 GT † | `denza-z9-gt` | Denza Z9 GT | 10 | ищем |
| 10 | Changan Qiyuan E07 † | `changan-qiyuan-e07` | Changan Qiyuan E07 | 10 | ищем |
| 11 | FAW Bestune Yueyi 07 | `faw-yueyi-07` | Bestune Yueyi 07 | 10 | готов |
| 12 | Polestar 4 | `polestar-4` | Polestar 4 | 10 | готов |
| 13 | Lynk & Co Z20 | `lynk-co-z20` | Lynk & Co Z20 | 9 | готов |
| 14 | Haval Raptor | `haval-raptor` | Haval Raptor | 9 | готов |
| 15 | Tank 300 Hi4-T | `tank-300` | Tank 300 Hi4-T | 9 | готов |
| 16 | Hongqi HQ9 | `hongqi-hq9` | Hongqi HQ9 | 9 | готов |
| 17 | Yangwang U7 | `yangwang-u7` | Yangwang U7 | 8 | готов |
| 18 | Geely Galaxy L6 | `geely-galaxy-l6` | Geely Galaxy L6 | 8 | готов |
| 19 | Zeekr Mix | `zeekr-mix` | Zeekr Mix | 8 | готов |
| 20 | Nio ES6 | `nio-es6` | Nio ES6 | 8 | готов |
| 21 | Nio ET7 | `nio-et7` | Nio ET7 | 8 | готов |
| 22 | Xpeng G7 | `xpeng-g7` | Xpeng G7 | 8 | готов |
| 23 | Hycan Z03 | `hycan-z03` | Hycan Z03 | 8 | готов |
| 24 | Arcfox Alpha S | `arcfox-alpha-s` | Arcfox Alpha S | 8 | готов |
| 25 | Deepal L06 | `deepal-l06` | Deepal L06 | 7 | готов |
| 26 | Chery eQ5 | `chery-eq5` | Chery eQ5 | 7 | готов |
| 27 | Dongfeng Aeolus L8 | `dongfeng-aeolus-l8` | Dongfeng Aeolus L8 | 7 | готов |
| 28 | Wuling Starlight S | `wuling-starlight-s` | Wuling Starlight S | 7 | готов |
| 29 | Weltmeister W6 | `weltmeister-w6` | Weltmeister W6 | 7 | готов |
| 30 | Li Auto Mega | `lixiang-mega` | Li Auto Mega | 6 | готов |
| 31 | Nio ES8 | `nio-es8` | Nio ES8 | 6 | готов |
| 32 | Nio Firefly | `nio-firefly` | Nio Firefly | 6 | готов |
| 33 | GAC Trumpchi E9 | `gac-trumpchi-e9` | GAC Trumpchi E9 | 6 | готов |
| 34 | Smart #1 | `smart-1` | Smart #1 | 6 | готов |
| 35 | Smart #5 | `smart-5` | Smart #5 | 6 | готов |
| 36 | BYD Seal 05 | `byd-seal-05` | BYD Seal 05 | 5 | готов |
| 37 | BYD Frigate 07 | `byd-frigate-07` | BYD Frigate 07 | 5 | готов |
| 38 | BYD Xia | `byd-xia` | BYD Xia | 5 | готов |
| 39 | Nio ET5 | `nio-et5` | Nio ET5 | 5 | готов |
| 40 | Changan Lumin | `changan-lumin` | Changan Lumin | 5 | ищем |
| 41 | GAC Aion Hyptec HT | `gac-aion-hyptec-ht` | GAC Hyptec HT | 5 | ищем |
| 42 | Exeed Exlantix ES | `exeed-exlantix-es` | Exeed Exlantix ES | 5 | ищем |
| 43 | Jetour Shanhai T1 | `jetour-shanhai-t1` | Jetour Shanhai T1 | 5 | ищем |
| 44 | Ora Ballet Cat | `ora-ballet-cat` | Ora Ballet Cat | 5 | ищем |
| 45 | IM Motors LS6 | `im-ls6` | IM Motors LS6 | 5 | ищем |
| 46 | Wuling Yangguang | `wuling-yangguang` | Wuling Yangguang | 5 | ищем |
| 47 | Neta V | `neta-v` | Neta V | 5 | ищем |
| 48 | Neta X | `neta-x` | Neta X | 5 | ищем |
| 49 | Polestar 2 | `polestar-2` | Polestar 2 | 5 | ищем |
| 50 | BYD Chazor | `byd-chazor` | BYD Chazor | 4 | ищем |
| 51 | Nio ET5T | `nio-et5t` | Nio ET5T | 4 | ищем |
| 52 | Nio ET9 | `nio-et9` | Nio ET9 | 4 | ищем |
| 53 | Nio Onvo L60 | `nio-onvo-l60` | Nio Onvo L60 | 4 | ищем |
| 54 | GAC Aion UT | `gac-aion-ut` | GAC Aion UT | 4 | ищем |
| 55 | Chery eQ1 | `chery-eq1` | Chery eQ1 | 4 | ищем |
| 56 | IM Motors LS7 | `im-ls7` | IM Motors LS7 | 4 | ищем |
| 57 | Wuling Bingo | `wuling-bingo` | Wuling Bingo | 4 | ищем |
| 58 | Venucia Big V | `venucia-big-v` | Venucia Big V | 4 | ищем |
| 59 | BYD Qin Pro | `byd-qin-pro` | BYD Qin Pro | 3 | ищем |
| 60 | Geely Geometry G6 | `geely-geometry-g6` | Geely Geometry G6 | 3 | ищем |
| 61 | Lynk & Co Z10 | `lynk-co-z10` | Lynk & Co Z10 | 3 | ищем |
| 62 | AITO Seres 7 | `aito-seres-7` | AITO Seres 7 | 3 | ищем |
| 63 | Jetour Shanhai L6/L7/L9 | `jetour-shanhai-l6-l7-l9` | Jetour Shanhai L6/L7/L9 | 3 | ищем |
| 64 | Roewe M7 DMH | `roewe-m7` | Roewe M7 DMH | 3 | ищем |
| 65 | Wuling Air EV | `wuling-air-ev` | Wuling Air EV | 3 | ищем |
| 66 | Neta U | `neta-u` | Neta U | 3 | ищем |
| 67 | HiPhi Y | `hiphi-y` | HiPhi Y | 3 | ищем |
| 68 | Arcfox Kaola | `arcfox-kaola` | Arcfox Kaola | 3 | ищем |
| 69 | Livan 9 | `livan-9` | Livan 9 | 3 | ищем |
| 70 | Fangchengbao Tai 7 | `fangchengbao-tai-7` | Fangchengbao Tai 7 | 2 | ищем |
| 71 | Lynk & Co 01 | `lynk-co-01` | Lynk & Co 01 | 2 | ищем |
| 72 | Luxeed S7 | `luxeed-s7` | Luxeed S7 | 2 | ищем |
| 73 | Maextro S800 | `maextro-s800` | Maextro S800 | 2 | ищем |
| 74 | Xpeng X9 | `xpeng-x9` | Xpeng X9 | 2 | ищем |
| 75 | iCar 03T | `icar-03t` | iCar 03T | 2 | ищем |
| 76 | Haval H6 | `haval-h6` | Haval H6 | 2 | ищем |
| 77 | Wey 07 | `wey-07` | Wey 07 | 2 | ищем |
| 78 | Dongfeng Aeolus E70 | `dongfeng-aeolus-e70` | Dongfeng Aeolus E70 | 2 | ищем |
| 79 | IM Motors L6 | `im-l6` | IM Motors L6 | 2 | ищем |
| 80 | IM Motors LS9 | `im-ls9` | IM Motors LS9 | 2 | ищем |
| 81 | Polestar 3 | `polestar-3` | Polestar 3 | 2 | ищем |
| 82 | Lotus Emeya | `lotus-emeya` | Lotus Emeya | 2 | ищем |
| 83 | Livan 7 | `livan-7` | Livan 7 | 2 | ищем |
| 84 | Nio ES7 | `nio-es7` | Nio ES7 | 1 | ищем |
| 85 | Nio Onvo L90 | `nio-onvo-l90` | Nio Onvo L90 | 1 | ищем |
| 86 | Leapmotor B01 | `leapmotor-b01` | Leapmotor B01 | 1 | ищем |
| 87 | Changan Benben E-Star | `changan-benben-e-star` | Changan Benben E-Star | 1 | ищем |
| 88 | GAC Aion LX | `gac-aion-lx` | GAC Aion LX | 1 | ищем |
| 89 | GAC Aion Hyptec GT | `gac-aion-hyptec-gt` | GAC Hyptec GT | 1 | ищем |
| 90 | Chery Tiggo 7 | `chery-tiggo-7` | Chery Tiggo 7 | 1 | ищем |
| 91 | Chery Tiggo 8 | `chery-tiggo-8` | Chery Tiggo 8 | 1 | ищем |
| 92 | Ora Lightning Cat | `ora-lightning-cat` | Ora Lightning Cat | 1 | ищем |
| 93 | Dongfeng Forthing V9 | `dongfeng-forthing-v9` | Dongfeng Forthing V9 | 1 | ищем |
| 94 | M-Hero M817 | `m-hero-m817` | M-Hero M817 | 1 | ищем |
| 95 | Roewe iMAX8 EV | `roewe-imax8-ev` | Roewe iMAX8 EV | 1 | ищем |
| 96 | MG ZS EV | `mg-zs-ev` | MG ZS EV | 1 | ищем |
| 97 | Baojun Yep | `baojun-yep` | Baojun Yep | 1 | ищем |
| 98 | Neta S | `neta-s` | Neta S | 1 | ищем |
| 99 | Jiyue 01 | `jiyue-01` | Jiyue 01 | 1 | ищем |
| 100 | Smart #3 | `smart-3` | Smart #3 | 1 | ищем |
| 101 | BAIC Beijing X55 | `baic-x55` | BAIC X55 | 1 | ищем |
| 102 | JAC Yiwei 3 | `jac-yiwei-3` | JAC Yiwei 3 | 1 | ищем |

### 5.2. Переименовать 7 файлов, не рисуя

| Машина | Файл сейчас (`gemini-hero/…`) | Имя по списку |
|---|---|---|
| BYD Tang L | `next21/final/BYD_Tang_L_Сервис_EV_BY.webp` | `model-byd-tang-l.webp` |
| Lynk & Co 06 EM-P | `missing-models/final/model-lynk-co-06-em-p.webp` | `model-lynk-co-06.webp` |
| Lynk & Co 07 EM-P | `missing-models/final/model-lynk-co-07-em-p.webp` | `model-lynk-co-07.webp` |
| Lynk & Co 09 EM-P | `missing-models/final/model-lynk-co-09-em-p.webp` | `model-lynk-co-09.webp` |
| Tank 500 Hi4-T/Z | `missing-models/final/model-tank-500-hi4-t.webp` | `model-tank-500-z.webp` |
| Fangchengbao Tai 3 | `extra2/final/model-byd-titanium-3.webp` (экспортное имя) | `model-fangchengbao-tai-3.webp` |
| Jishi 01 | `next50/final/model-rox-01.webp` (экспортное имя) | `model-jishi-01.webp` |

### 5.3. Хабы 16 новых марок

`brand-<brand>.webp`, машина без людей. Марка и модель по умолчанию: Hongqi
E-QM5, Leapmotor C11, GAC Aion Y, GAC Trumpchi GS8, Xpeng P7, MG4, Rox 01,
Lynk & Co 900, Evolute i-Space, Arcfox T1, Yangwang U9, Weltmeister EX5, Tank
400 Hi4-T, Denza N8, AITO Seres 5, Chery QQ Ice Cream. У всех 16 модель уже
нарисована. Вопрос Артёму – §9, пункт 3.

### 5.4. Не рисовать до решения Артёма

40 иностранных моделей (BMW i3, Tesla, Mazda EZ-6 и другие – список в
`proto/hero/zadacha-kimi-novye-modeli.md`), 57 моделей без спроса в Минске,
11 альтернативных кадров старых марок.

## 6. Чем генерировать – проверено 08.12.2026

| Канал | Состояние |
|---|---|
| Codex CLI на маке – конвейер Клода `proto/hero/gen.py` | вход по подписке ChatGPT есть. 08.12 в 11:39 и 11:41 был лимит подписки («try again at 11:43 AM»); в 11:44 и 11:45 после сброса обе модели конвейера (`gpt-5.6-luna`, `gpt-5.6-sol`) ответили. Картинку сегодня не генерировал |
| Веб-ChatGPT и веб-Gemini в Chrome Артёма – так рисовала Кими | из ZCode недоступны: Chrome на маке эта среда не управляет, VPS-Chrome в ChatGPT не залогинен (кнопка Log in) |
| Google Drive | недоступен без входа Артёма в браузере |

Лимиты по журналу Кими: ChatGPT – жёсткий лимит 07.12 в 15:05, сброс в 16:54,
до лимита принято 15 кадров; Gemini – жёсткого лимита не было, дневная норма
не измерена.

## 7. Порядок работы

1. Образец: готовый из `gemini-hero/remaining-models/input/` или поиск на
   Commons (пауза 3 секунды между запросами, при 429 – стоп). Сетка образцов
   глазами: та же модель и поколение, спереди-сбоку, целиком.
2. Генерация строго по одной (ChatGPT веб – пачки по 3), от образца, с правилами
   §2. Новая модель – новый чистый чат.
3. Приёмка: полный кадр → крупный перед → сверка с образцом. Ширина, двери,
   фары, диски, шильдик, пустая рамка, без людей.
4. WebP 1672 × 941, имя из §5.1. Журнал: ACCEPTED, REJECTED, ERROR, LIMIT.
5. Каждые 20 принятых – в Drive, имена перечитать, затем UPLOADED.
6. После волны – контактный лист «образец | результат», страница с голосом,
   обновить этот файл и `docs/sostoyanie.md`.

## 8. Грабли

- Gemini: на одну машину – новый чистый чат; до прикрепления включить
  «Создание изображений» и 16:9. Новая модель в старом чате даёт отказ.
- «Я просто языковая модель» от Gemini – технический отказ, не брак кадра.
- ChatGPT пачкой по 3: порядок и число скачанных файлов не принимать на веру,
  каждый смотреть и раскладывать по фактической модели.
- Не переносить шильдики между марками, не добавлять символы в световые полосы.
- Mac: у Python нет корневых сертификатов – сеть через curl; WebP через ffmpeg
  libwebp; у `codex -i` жадный разбор – перед промтом ставить `--`; список
  целей передавать через bash, zsh не делит строку; `PYTHONDONTWRITEBYTECODE=1`.
- Лимит Codex – остановиться до сброса, модели не перебирать, платный API не
  брать.
- `~/Downloads/Deford` используют ещё чаты (проверка 08.12, код 1) – файлы Кими
  не править, свои класть в папку этого проекта.
- В репо 22 незакоммиченных `img/hero/*.webp` от Клода (01.12) – чужие, не
  трогать и не коммитить.

## 9. Нужно от Артёма

1. **Канал.** Рекомендую конвейер Клода через Codex: сам рисует, сам судит,
   пишет журнал, браузер не нужен; сначала поправить `gen.py` под §2.2 и
   показать пробу из 3 моделей. Запас – веб-ChatGPT и Gemini, как Кими (тогда
   нужен один вход Артёма в браузере ZCode).
2. **Шильдики.** Подтвердить, что оставляем штатные: в двух мд репо написано
   обратное.
3. **Хабы 16 марок.** Копия баннера модели-по-умолчанию или отдельный второй
   ракурс, как у старых 11 марок.
4. **Четыре модели вне очереди Кими** († в §5.1): рисовать или снять.
5. **Drive.** Куда класть готовое без доступа к Drive Артёма.

## Источники

- Код Клода: `proto/hero/gen.py`, `refs.py`, `cars.json` в репо
  `~/Sites/evolution-service-minsk-deford`; журнал `.genimg/gen/run.log` (01.12,
  22 OK, 6 FAIL).
- Чат Клода 01.12: `9014d3df-361d-49cb-b815-2eee3a558b85`; выжимка
  `~/.claude/vyzhimki/evolution-hero-foto-2026-12-01.md`.
- Чат Кими 03–07.12: сессия `865df2b3-4d4f-49e6-b2f2-fbe2762f7963`
  (`~/.kimi-code/sessions/wm_9a658432-626f-47a6-ac8a-60c5a7d591c1/`), 179
  промтов; состояние `~/Downloads/Deford/docs/sostoyanie.md`; передача
  `gemini-hero/remaining-models/POLNY-OTCHET.md`, `PEREDACHA.md`, `STATUS.md`.
- Список моделей: `proto/hero/zadacha-kimi-novye-modeli.md` (Клод, 06.12).
