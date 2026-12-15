# TEYES: человеческие адреса карточек товаров

**Итог:** предлагаю убрать из адресов карточек «tproduct» и номер и называть карточку по-английски: модель Teyes + машина + годы. Старые адреса 301-м уведут на новые все 5 184 карточки сразу, а не только те, у которых есть показы: механизм уже стоит в коде. Риск для поиска маленький, карточки дают 2–9% показов сайта и почти ноль входов. Нужно ваше «да» на схему и решение по 15 дублям.

## 1. Как будет выглядеть адрес

| | Адрес |
|---|---|
| Сейчас | teyes-sibir.ru/store/catalog/dacia/**tproduct/442569624742-shtatnaya-magnitola-teyes-cc3l-dacia-dus** |
| Будет | teyes-sibir.ru/store/catalog/dacia/**teyes-cc3l-dacia-duster-2010-2017** |

- Номер и «tproduct» – хвост Тильды, они уходят.
- «Штатная магнитола» в адрес не идёт: это уже сказано разделом «catalog» и заголовком страницы. Остаются модель Teyes, машина и годы, это и есть то, что ищут.
- Слова по-английски, транслит только для того, у чего английского нет. Например, «Переходная рамка Suzuki Ignis (2016-2020) (9")» → `/store/accessories/adapter-frame-suzuki-ignis-2016-2020-9`.
- Адрес задаётся один раз при заведении товара. Если потом поправить название в админке, адрес не поменяется, иначе каждое переименование ломало бы ссылки.

## 2. Карта магазина

```
/store                                 магазин
├── /store/catalog                     магнитолы по маркам машин (хаб марок)
│   └── /store/catalog/<марка>          раздел марки: /store/catalog/toyota
│       └── /store/catalog/<марка>/<товар>   /store/catalog/toyota/teyes-cc3l-toyota-land-cruiser-200-2007-2015
├── /store/teyes                       магнитолы Teyes без привязки к машине (сейчас /store/catalog_teyes)
│   └── /store/teyes/<товар>            /store/teyes/cc4-pro
├── /store/accessories                 рамки, кабели, камеры
│   └── /store/accessories/<товар>
├── /store/signaling, /store/closers   как сейчас
```

## 3. Вопрос: менять только карточки или ещё и раздел Teyes

**А. Только карточки (рекомендую).** Разделы остаются как есть, в том числе `/store/catalog_teyes`. Минимум переездов: разделы магазина дают показы (`/store/catalog` – 194 показа в Google и 71 в Яндексе), трогать их незачем.

**Б. Карточки + раздел Teyes.** `/store/catalog_teyes` → `/store/teyes`, карточки внутри – `/store/teyes/cc4-pro`. Адрес чище: без подчёркивания и без двойного «catalog». Цена – ещё один переезд с 301 у раздела, у которого 82 показа в Google и 29 в Яндексе за 2 недели.

В карте выше нарисован вариант Б. При варианте А карточки Teyes будут `/store/catalog_teyes/cc4-pro`.

## 4. Сколько поиска приносят карточки сейчас
- **Google, июль–декабрь:** 831 карточка хоть раз показалась в выдаче. Вместе это 3 415 показов и 192 клика, около 9% показов сайта.
- **Яндекс, 28.11–11.12:** показались 43 карточки, у них 260 показов и 5 кликов, около 2% показов сайта.
- **Метрика, июль–декабрь:** из поиска не было ни одного входа сразу на карточку. Поисковый трафик идёт на главную, страницы `/multimedia_teyes/…`, работы и услуги.
- Поэтому смена адресов карточек почти ничем не рискует. 301 переносит накопленное на новый адрес, а терять тут почти нечего.

## 5. Редирект – на все карточки, не только на «стабильные»
- В коде уже есть правило: любой старый адрес с `/tproduct/<номер>-` ведёт на карточку с этим номером. Оно же сейчас уводит старые адреса Тильды вида `/catalog_toyota/tproduct/…`. После смены адреса правило сразу поведёт на новый, без цепочки из двух редиректов.
- Ставить 301 выборочно нет смысла: это одно правило на все товары, оно ничего не стоит.
- **42 карточки со стабильными показами** проверю отдельно руками: старый адрес отдаёт 301, новый отвечает 200. Потом отправлю их на переобход в Вебмастер и Search Console. «Стабильные» – показы в Google 4 месяца из 6 и чаще или в Яндексе 5 дней из 14 и чаще.

| Карточка | Google: месяцев с показами из 6 | Google: показы / клики | Яндекс за 2 недели: дней с показами / показы | Новый адрес |
|---|---|---|---|---|
| [Teyes CC4 Pro](https://teyes-sibir.ru/store/catalog_teyes/tproduct/735723214102-teyes-cc4-pro) | 6 | 81 / 10 | 12 / 28 | /store/teyes/cc4-pro |
| [Teyes CC4](https://teyes-sibir.ru/store/catalog_teyes/tproduct/209607957732-teyes-cc4) | 5 | 75 / 6 | 12 / 31 | /store/teyes/cc4 |
| [Штатная магнитола Teyes CC3L Chery Bonus E3 A19 2013 - 2017](https://teyes-sibir.ru/store/catalog/chery/tproduct/484005387342-shtatnaya-magnitola-teyes-cc3l-chery-bon) | 4 | 94 / 0 | 0 / 0 | /store/catalog/chery/teyes-cc3l-chery-bonus-e3-a19-2013-2017 |
| [Teyes Lux One](https://teyes-sibir.ru/store/catalog_teyes/tproduct/719229089392-teyes-lux-one) | 5 | 64 / 4 | 12 / 20 | /store/teyes/lux-one |
| [Teyes CC4L](https://teyes-sibir.ru/store/catalog_teyes/tproduct/292601418762-teyes-cc4l) | 5 | 39 / 5 | 13 / 43 | /store/teyes/cc4l |
| [Teyes CC3 2K](https://teyes-sibir.ru/store/catalog_teyes/tproduct/516229718052-teyes-cc3-2k) | 5 | 16 / 3 | 11 / 45 | /store/teyes/cc3-2k |
| [Штатная магнитола Teyes LUX ONE Toyota Corolla 12 E210 XP210](https://teyes-sibir.ru/store/catalog/toyota/tproduct/926971073162-shtatnaya-magnitola-teyes-lux-one-toyota) | 5 | 49 / 10 | 0 / 0 | /store/catalog/toyota/teyes-lux-one-toyota-corolla-12-e210-xp210-2018-2023 |
| [Штатная магнитола Teyes CC3L Seat Leon 3 2012 - 2020](https://teyes-sibir.ru/store/catalog/seat/tproduct/920674260502-shtatnaya-magnitola-teyes-cc3l-seat-leon) | 5 | 37 / 0 | 0 / 0 | /store/catalog/seat/teyes-cc3l-seat-leon-3-2012-2020 |
| [Штатная магнитола Teyes LUX ONE Kia Cerato 4 IV 2018 - 2021](https://teyes-sibir.ru/catalog_kia/tproduct/739728843692-shtatnaya-magnitola-teyes-lux-one-kia-ce) | 4 | 37 / 2 | 0 / 0 | /store/catalog/kia/teyes-lux-one-kia-cerato-4-iv-2018-2021 |
| [Штатная магнитола Teyes CC4 Pro Lexus GS300 2 S160 1997 - 20](https://teyes-sibir.ru/store/catalog/lexus/tproduct/469120214242-shtatnaya-magnitola-teyes-cc4-pro-lexus) | 5 | 28 / 1 | 2 / 4 | /store/catalog/lexus/teyes-cc4-pro-lexus-gs300-2-s160-1997-2004 |
| [Штатная магнитола Teyes CC3L Toyota Brevis G10 2001-2007](https://teyes-sibir.ru/catalog_toyota/tproduct/844179735822-shtatnaya-magnitola-teyes-cc3l-toyota-br) | 6 | 30 / 2 | 0 / 0 | /store/catalog/toyota/teyes-cc3l-toyota-brevis-g10-2001-2007 |
| [Штатная магнитола Teyes CC4 Pro Lexus RX300 RX330 RX350 RX40](https://teyes-sibir.ru/store/catalog/lexus/tproduct/345131078122-shtatnaya-magnitola-teyes-cc4-pro-lexus) | 5 | 28 / 1 | 0 / 0 | /store/catalog/lexus/teyes-cc4-pro-lexus-rx300-rx330-rx350-rx400h-ii-2-2003-2009-for-toyota-harrier-xu30-ii-2-2003-2013 |
| [Штатная магнитола Teyes CC4 Pro Lexus ES ES200 ES250 ES300h ](https://teyes-sibir.ru/store/catalog/lexus/tproduct/368540554082-shtatnaya-magnitola-teyes-cc4-pro-lexus) | 5 | 25 / 0 | 0 / 0 | /store/catalog/lexus/teyes-cc4-pro-lexus-es-es200-es250-es300h-es350-xv60-vi-6-2012-2018 |
| [Teyes CC4 Pro 12'3](https://teyes-sibir.ru/store/catalog_teyes/tproduct/612192963373-teyes-cc4-pro-123) | 2 | 5 / 0 | 12 / 19 | /store/teyes/cc4-pro-12-3 |
| [Штатная магнитола Teyes CC3L Honda CRV CR-V 3 RE 2006 - 2012](https://teyes-sibir.ru/store/catalog/honda/tproduct/229169876002-shtatnaya-magnitola-teyes-cc3l-honda-crv) | 4 | 24 / 0 | 0 / 0 | /store/catalog/honda/teyes-cc3l-honda-crv-cr-v-3-re-2006-2012 |
| [Штатная магнитола Teyes CC4 Pro Nissan Leaf ZE1 2017-2024](https://teyes-sibir.ru/store/catalog/nissan/tproduct/591767441242-shtatnaya-magnitola-teyes-cc4-pro-nissan) | 6 | 22 / 1 | 0 / 0 | /store/catalog/nissan/teyes-cc4-pro-nissan-leaf-ze1-2017-2024 |
| [Штатная магнитола Teyes CC4 Pro Honda Jazz 3 Fit 3 GP GK 201](https://teyes-sibir.ru/store/catalog/honda/tproduct/502432875792-shtatnaya-magnitola-teyes-cc4-pro-honda) | 6 | 19 / 1 | 0 / 0 | /store/catalog/honda/teyes-cc4-pro-honda-jazz-3-fit-3-gp-gk-2013-2020 |
| [Штатная магнитола Teyes CC4 Pro Toyota Allion Premio T240 20](https://teyes-sibir.ru/store/catalog/toyota/tproduct/600971699442-shtatnaya-magnitola-teyes-cc4-pro-toyota) | 6 | 18 / 1 | 0 / 0 | /store/catalog/toyota/teyes-cc4-pro-toyota-allion-premio-t240-2001-2007 |
| [Штатная магнитола Teyes CC4 Pro Hyundai Solaris [F1] 2010-20](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/212715824052-shtatnaya-magnitola-teyes-cc4-pro-hyunda) | 4 | 17 / 0 | 0 / 0 | /store/catalog/hyundai/teyes-cc4-pro-hyundai-solaris-f1-2010-2016 |
| [Штатная магнитола Teyes CC4 Pro Toyota Harrier XU60 [F1] [F2](https://teyes-sibir.ru/catalog_toyota/tproduct/159325311432-shtatnaya-magnitola-teyes-cc4-pro-toyota) | 5 | 15 / 0 | 0 / 0 | /store/catalog/toyota/teyes-cc4-pro-toyota-harrier-xu60-f1-f2-2013-2020 |
| [Штатная магнитола Teyes CC3L Kia Ray 2011 - 2017](https://teyes-sibir.ru/catalog_kia/tproduct/638220015802-shtatnaya-magnitola-teyes-cc3l-kia-ray-2) | 4 | 15 / 0 | 0 / 0 | /store/catalog/kia/teyes-cc3l-kia-ray-2011-2017 |
| [Штатная магнитола Teyes CC3L Subaru Forester 5 Impreza 5 201](https://teyes-sibir.ru/store/catalog/subaru/tproduct/868760562372-shtatnaya-magnitola-teyes-cc3l-subaru-fo) | 4 | 14 / 0 | 0 / 0 | /store/catalog/subaru/teyes-cc3l-subaru-forester-5-impreza-5-2018-2023 |
| [Штатная магнитола Teyes CC4 Pro Nissan Pathfinder 4 R52 [F1]](https://teyes-sibir.ru/store/catalog/nissan/tproduct/612523650192-shtatnaya-magnitola-teyes-cc4-pro-nissan) | 5 | 14 / 1 | 0 / 0 | /store/catalog/nissan/teyes-cc4-pro-nissan-pathfinder-4-r52-f1-2012-2020 |
| [Штатная магнитола Teyes CC4 Pro Toyota Wish 2 II XE20 2009-2](https://teyes-sibir.ru/catalog_toyota/tproduct/736734857382-shtatnaya-magnitola-teyes-cc4-pro-toyota) | 5 | 13 / 1 | 0 / 0 | /store/catalog/toyota/teyes-cc4-pro-toyota-wish-2-ii-xe20-2009-2017 |
| [Штатная магнитола Teyes CC3L A LADA Vesta NG 2023](https://teyes-sibir.ru/store/catalog/lada/tproduct/263180736562-shtatnaya-magnitola-teyes-cc3l-a-lada-ve) | 6 | 12 / 0 | 0 / 0 | /store/catalog/lada/teyes-cc3l-a-lada-vesta-ng-2023 |
| [Штатная магнитола Teyes CC4 Pro Nissan Pathfinder R51 2004 -](https://teyes-sibir.ru/store/catalog/nissan/tproduct/132234497932-shtatnaya-magnitola-teyes-cc4-pro-nissan) | 4 | 11 / 0 | 0 / 0 | /store/catalog/nissan/teyes-cc4-pro-nissan-pathfinder-r51-2004-2009 |
| [Teyes CC3 2К 13"](https://teyes-sibir.ru/store/catalog_teyes/tproduct/664488103462-teyes-cc3-2k-13) | 4 | 11 / 0 | 0 / 0 | /store/teyes/cc3-2k-13 |
| [Штатная магнитола Teyes CC4 Pro Toyota RAV4 4 XA40 5 XA50 [L](https://teyes-sibir.ru/store/catalog/toyota/tproduct/378567828462-shtatnaya-magnitola-teyes-cc4-pro-toyota) | 4 | 11 / 0 | 0 / 0 | /store/catalog/toyota/teyes-cc4-pro-toyota-rav4-4-xa40-5-xa50-left-hand-drive-2012-2018 |
| [Штатная магнитола Teyes CC3L B Kia Cerato 3 2013 - 2020](https://teyes-sibir.ru/store/catalog/kia/tproduct/511186024402-shtatnaya-magnitola-teyes-cc3l-b-kia-cer) | 4 | 10 / 0 | 0 / 0 | /store/catalog/kia/teyes-cc3l-b-kia-cerato-3-2013-2020 |
| [Штатная магнитола Teyes CC4 Pro Toyota Land Cruiser Prado 15](https://teyes-sibir.ru/store/catalog/toyota/tproduct/551669906672-shtatnaya-magnitola-teyes-cc4-pro-toyota) | 4 | 10 / 0 | 0 / 0 | /store/catalog/toyota/teyes-cc4-pro-toyota-land-cruiser-prado-150-2018-2020 |
| [Teyes CC3L](https://teyes-sibir.ru/catalog_teyes/tproduct/916525068012-teyes-cc3l) | 4 | 9 / 2 | 0 / 0 | /store/teyes/cc3l |
| [Штатная магнитола Teyes CC4 Pro Honda Shuttle 2 [Right hand ](https://teyes-sibir.ru/store/catalog/honda/tproduct/763973967622-shtatnaya-magnitola-teyes-cc4-pro-honda) | 4 | 9 / 0 | 0 / 0 | /store/catalog/honda/teyes-cc4-pro-honda-shuttle-2-right-hand-drive-2015-2020 |
| [Штатная магнитола Teyes CC3L Lexus HS250H F10 2009 - 2012](https://teyes-sibir.ru/catalog_lexus/tproduct/929583937212-shtatnaya-magnitola-teyes-cc3l-lexus-hs2) | 6 | 8 / 1 | 0 / 0 | /store/catalog/lexus/teyes-cc3l-lexus-hs250h-f10-2009-2012 |
| [Штатная магнитола Teyes CC4 Pro Lexus NX200 Z10 NX 200 2014 ](https://teyes-sibir.ru/store/catalog/lexus/tproduct/575476295902-shtatnaya-magnitola-teyes-cc4-pro-lexus) | 5 | 8 / 0 | 0 / 0 | /store/catalog/lexus/teyes-cc4-pro-lexus-nx200-z10-nx-200-2014-2020 |
| [Штатная магнитола Teyes CC3L Haval H3 H5 2011-2016](https://teyes-sibir.ru/store/catalog/haval/tproduct/341015604982-shtatnaya-magnitola-teyes-cc3l-haval-h3) | 4 | 8 / 0 | 0 / 0 | /store/catalog/haval/teyes-cc3l-haval-h3-h5-2011-2016 |
| [Штатная магнитола Teyes CC3L Suzuki Spacia 2 II 2017 - 2023](https://teyes-sibir.ru/catalog_suzuki/tproduct/146511908002-shtatnaya-magnitola-teyes-cc3l-suzuki-sp) | 4 | 8 / 0 | 0 / 0 | /store/catalog/suzuki/teyes-cc3l-suzuki-spacia-2-ii-2017-2023 |
| [Штатная магнитола Teyes CC3 2K Lincoln Navigator 2002 - 2006](https://teyes-sibir.ru/catalog_lincoln/tproduct/116029992062-shtatnaya-magnitola-teyes-cc3-2k-lincoln) | 4 | 7 / 0 | 0 / 0 | /store/catalog/lincoln/teyes-cc3-2k-lincoln-navigator-2002-2006 |
| [Штатная магнитола Teyes CC3L Foton View 2009 - 2012](https://teyes-sibir.ru/store/catalog/foton/tproduct/689910642782-shtatnaya-magnitola-teyes-cc3l-foton-vie) | 4 | 7 / 0 | 0 / 0 | /store/catalog/foton/teyes-cc3l-foton-view-2009-2012 |
| [Штатная магнитола Teyes CC4 Pro Hyundai Tucson 3 2015 - 2018](https://teyes-sibir.ru/catalog_hyundai/tproduct/340325780452-shtatnaya-magnitola-teyes-cc4-pro-hyunda) | 4 | 6 / 0 | 0 / 0 | /store/catalog/hyundai/teyes-cc4-pro-hyundai-tucson-3-2015-2018-right-hand-driver |
| [Штатная магнитола Teyes CC4 Pro Hyundai H1 2 Grand Starex TQ](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/782357776232-shtatnaya-magnitola-teyes-cc4-pro-hyunda) | 4 | 6 / 1 | 0 / 0 | /store/catalog/hyundai/teyes-cc4-pro-hyundai-h1-2-grand-starex-tq-2017-2022 |
| [Штатная магнитола Teyes CC3L Nissan Murano Z50 2002 - 2015](https://teyes-sibir.ru/catalog_nissan/tproduct/418281131442-shtatnaya-magnitola-teyes-cc3l-nissan-mu) | 4 | 4 / 0 | 0 / 0 | /store/catalog/nissan/teyes-cc3l-nissan-murano-z50-2002-2015 |
| [Штатная магнитола Teyes CC3 2K F1 Renault Master 2010 - 2019](https://teyes-sibir.ru/catalog_renault/tproduct/620479424582-shtatnaya-magnitola-teyes-cc3-2k-f1-rena) | 4 | 4 / 1 | 0 / 0 | /store/catalog/renault/teyes-cc3-2k-f1-renault-master-2010-2019 |

## 6. Вопрос: 15 пар дублей
У 15 пар товаров одинаковое название в одном разделе, часто ещё и с разной ценой. Для поиска это две одинаковые страницы, к тому же им не дать разные адреса. Что с ними сделать: оставить одну карточку и 301 со второй, или это разные товары, и надо поправить название?

| Название | Карточка 1 | Карточка 2 |
|---|---|---|
| Штатная магнитола Teyes CC3 2K A Buick Regal 2013 - 2017 | [38 900 ₽](https://teyes-sibir.ru/store/catalog/buick/tproduct/597919521742-shtatnaya-magnitola-teyes-cc3-2k-a-buick) | [17 500 ₽](https://teyes-sibir.ru/store/catalog/buick/tproduct/823764853382-shtatnaya-magnitola-teyes-cc3-2k-a-buick) |
| Штатная магнитола Teyes CC3 2K B Buick Regal 2013 - 2017 | [36 900 ₽](https://teyes-sibir.ru/store/catalog/buick/tproduct/250507453772-shtatnaya-magnitola-teyes-cc3-2k-b-buick) | [17 500 ₽](https://teyes-sibir.ru/store/catalog/buick/tproduct/265967765332-shtatnaya-magnitola-teyes-cc3-2k-b-buick) |
| Штатная магнитола Teyes CC4 Pro Honda Civic 8 FK FN FD 2005-2012 | [55 970 ₽](https://teyes-sibir.ru/store/catalog/honda/tproduct/994674294342-shtatnaya-magnitola-teyes-cc4-pro-honda) | [56 370 ₽](https://teyes-sibir.ru/store/catalog/honda/tproduct/933548510152-shtatnaya-magnitola-teyes-cc4-pro-honda) |
| Штатная магнитола Teyes CC3L Mercedes Benz E-Class S211 W211 CLS Class | [17 500 ₽](https://teyes-sibir.ru/store/catalog/mercedes/tproduct/422577424582-shtatnaya-magnitola-teyes-cc3l-mercedes) | [17 500 ₽](https://teyes-sibir.ru/store/catalog/mercedes/tproduct/247342427212-shtatnaya-magnitola-teyes-cc3l-mercedes) |
| Штатная магнитола Teyes CC3L Nissan Navara 3 D40 2004 - 2010 | [17 500 ₽](https://teyes-sibir.ru/store/catalog/nissan/tproduct/719691998472-shtatnaya-magnitola-teyes-cc3l-nissan-na) | [17 500 ₽](https://teyes-sibir.ru/store/catalog/nissan/tproduct/426202904752-shtatnaya-magnitola-teyes-cc3l-nissan-na) |
| Штатная магнитола Teyes CC4 Pro Nissan Note 2 E12 2012 - 2021 | [56 170 ₽](https://teyes-sibir.ru/store/catalog/nissan/tproduct/859382200712-shtatnaya-magnitola-teyes-cc4-pro-nissan) | [56 170 ₽](https://teyes-sibir.ru/store/catalog/nissan/tproduct/839351576062-shtatnaya-magnitola-teyes-cc4-pro-nissan) |
| Штатная магнитола Teyes CC4 Pro 12.3" Nissan NV200 M20 (2009-2023) F2 | [101 580 ₽](https://teyes-sibir.ru/store/catalog/nissan/tproduct/617729291463-shtatnaya-magnitola-teyes-cc4-pro-123-ni) | [76 000 ₽](https://teyes-sibir.ru/store/catalog/nissan/tproduct/868069614493-shtatnaya-magnitola-teyes-cc4-pro-123-ni) |
| Штатная магнитола Teyes CC3 2K A Opel Insignia 2013 - 2017 | [38 900 ₽](https://teyes-sibir.ru/store/catalog/opel/tproduct/439953734032-shtatnaya-magnitola-teyes-cc3-2k-a-opel) | [17 500 ₽](https://teyes-sibir.ru/store/catalog/opel/tproduct/864241763012-shtatnaya-magnitola-teyes-cc3-2k-a-opel) |
| Штатная магнитола Teyes CC3 2K B Opel Insignia 2013 - 2017 | [38 900 ₽](https://teyes-sibir.ru/store/catalog/opel/tproduct/846660537742-shtatnaya-magnitola-teyes-cc3-2k-b-opel) | [17 500 ₽](https://teyes-sibir.ru/store/catalog/opel/tproduct/843243557082-shtatnaya-magnitola-teyes-cc3-2k-b-opel) |
| Штатная магнитола Teyes CC3 2K Skoda Octavia 2 A5 2008 - 2013 | [42 100 ₽](https://teyes-sibir.ru/store/catalog/skoda/tproduct/441088997242-shtatnaya-magnitola-teyes-cc3-2k-skoda-o) | [42 100 ₽](https://teyes-sibir.ru/store/catalog/skoda/tproduct/131728782992-shtatnaya-magnitola-teyes-cc3-2k-skoda-o) |
| Штатная магнитола Teyes CC4 Pro Toyota RAV4 5 XA50 2018-2023 | [57 130 ₽](https://teyes-sibir.ru/store/catalog/toyota/tproduct/212301354972-shtatnaya-magnitola-teyes-cc4-pro-toyota) | [56 960 ₽](https://teyes-sibir.ru/store/catalog/toyota/tproduct/347660236232-shtatnaya-magnitola-teyes-cc4-pro-toyota) |
| Голосовой помощник Hanna AI - офлайн версия неограниченного пользовани | [3 000 ₽](https://teyes-sibir.ru/store/accessories/tproduct/813020379941-golosovoy-pomoshchnik-hanna-ai-oflayn-versiya-neogranichenno) | [6 000 ₽](https://teyes-sibir.ru/store/accessories/tproduct/830213070521-golosovoy-pomoshchnik-hanna-ai-oflayn-versiya-neogranichenno) |
| Система охраны Teyes Online - 6 месяцев сервиса | [3 000 ₽](https://teyes-sibir.ru/store/accessories/tproduct/812518500545-sistema-okhrany-teyes-online-6-mesyatsev-servisa) | [6 000 ₽](https://teyes-sibir.ru/store/accessories/tproduct/871394235406-sistema-okhrany-teyes-online-6-mesyatsev-servisa) |
| Переходная рамка BMW 5-Series E61 E60 (CCC) (2003-2007) (12 3") | [16 100 ₽](https://teyes-sibir.ru/store/accessories/tproduct/812857375469-perekhodnaya-ramka-bmw-5-series-e61-e60-ccc-2003-2007-12-3) | [9 300 ₽](https://teyes-sibir.ru/store/accessories/tproduct/874766046778-perekhodnaya-ramka-bmw-5-series-e61-e60-ccc-2003-2007-12-3) |
| Переходная рамка Toyota Corolla 9 E120 E130 (2003-2007) (7") | [3 800 ₽](https://teyes-sibir.ru/store/accessories/tproduct/838617455612-perekhodnaya-ramka-toyota-corolla-9-e120-e130-2003-2007-7) | [3 000 ₽](https://teyes-sibir.ru/store/accessories/tproduct/810284895795-perekhodnaya-ramka-toyota-corolla-9-e120-e130-2003-2007-7) |

## 7. Как сделаю
1. Адреса всех карточек – отдельным файлом «номер → адрес», сгенерирую один раз. Сами товары в products.json не трогаю: их ведёт админка.
2. Страница товара, каталог, ссылки, карта сайта sitemap.xml и canonical берут адрес оттуда. Новая карточка из админки получает адрес сразу.
3. 301 по номеру уже есть – проверю живьём 42 стабильные карточки и выборку остальных.
4. Переобход в Вебмастере и Search Console. Через 2 недели сверю показы карточек с этими цифрами.

Срок – около 3 часов работы, двумя шагами с проверкой каждого.

## Что нужно от вас
1. «Да» на схему адреса: модель Teyes + машина + годы, по-английски.
2. Вариант А или Б для раздела Teyes.
3. По дублям: склеивать или переименовывать. Можно ответить «склеивай, оставляй дешёвую» или «дорогую».
