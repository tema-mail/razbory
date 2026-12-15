# TEYES: новый блок цены на всех товарах

**Итог:** новый вид карточки включён на всех 5 184 товарах сайта, рассрочка везде «от 2 500 ₽ / мес.». Есть два вопроса по ценам, оба со ссылками ниже. Главный: у 5 031 товара в админке нет безналичной цены.

## 1. Что теперь на карточках
- **Есть безналичная цена (153 товара).** Блок как на CC4 Pro: наличные крупно, безнал со знаком СБП, рассрочка со знаком Т-Банка.
- **Безналичной цены нет (5 031 товар).** Видна цена и строка «В рассрочку от 2 500 ₽ / мес.». Строки безнала и подписи «со скидкой за наличный» нет: показывать скидку, которой нет, нельзя.
- **Товары дешевле 5 000 ₽ (890 шт., в основном аксессуары).** Видна только цена: платёж 2 500 ₽ в месяц за кабель за 900 ₽ выглядит как ошибка. Скажете – включу рассрочку и там.
- **Телефон на всех товарах:** в «Дополнительно» виден один пункт, остальные по кнопке; две кнопки, «Оформить заказ» и «Записаться на установку»; сердечко на фото.
- Сверху карточки больше нет «Модели магнитолы» и SEO-строки, она стоит в конце «Описания».
- Выложено на боевой teyes-sibir.ru и проверено на живом сайте.

![CC4 Pro – есть безнал](tel-cc4.webp)

![Audi A4 – безнала в админке нет](tel-bez.webp)

## 2. Вопрос 1 – явная ошибка в цене
- [Штатная магнитола Teyes CC3L Dacia Duster 2010–2017](https://teyes-sibir.ru/store/catalog/dacia/tproduct/442569624742-shtatnaya-magnitola-teyes-cc3l-dacia-dus): наличные 25 500 ₽, а вторая цена 392 900 ₽. На сайте показано «За безналичный расчёт: 392 900 ₽». Похоже на опечатку, нужна правильная цифра.

## 3. Вопрос 2 – у кого нет безналичной цены
Безнал берётся из второй цены товара в админке. Она заполнена только у 153 товаров из 5 184.

Без второй цены:
- основной каталог Teyes – 6 товаров: [CC3 2K](https://teyes-sibir.ru/store/catalog_teyes/tproduct/516229718052-teyes-cc3-2k), [CC3 2K 13"](https://teyes-sibir.ru/store/catalog_teyes/tproduct/664488103462-teyes-cc3-2k-13), [CC3L](https://teyes-sibir.ru/store/catalog_teyes/tproduct/916525068012-teyes-cc3l), [CC4 Pro 12'3](https://teyes-sibir.ru/store/catalog_teyes/tproduct/612192963373-teyes-cc4-pro-123), [CC4L](https://teyes-sibir.ru/store/catalog_teyes/tproduct/292601418762-teyes-cc4l), [Lux One](https://teyes-sibir.ru/store/catalog_teyes/tproduct/719229089392-teyes-lux-one);
- магнитолы по маркам – 3 216;
- аксессуары – 1 809.

**[Полный список 5 031 товара со ссылками (CSV, открывается в Excel)](bez-beznala.csv)**

Как закрыть: либо вписать вторую цену в админке у нужных товаров, либо назвать одну наценку за безнал в процентах, и я поставлю её на все товары сразу. Сейчас у заполненных товаров наценка от 4 до 28%, чаще всего около 11%.

## 4. Где безнал уже стоит – проверьте, это безнал, а не старая цена
Раньше эта вторая цена показывалась зачёркнутой, как скидка. Теперь она подписана «За безналичный расчёт». Если у какого-то товара это была старая цена до скидки, а не безнал, его нужно поправить. Таблица отсортирована по разнице: сверху самые большие.

**[Этот же список в CSV](s-beznalom.csv)**

| Товар | Вариант | Наличные | Безнал | Разница |
|---|---|---|---|---|
| [Штатная магнитола Teyes CC3L Dacia Duster 2010 - 2017](https://teyes-sibir.ru/store/catalog/dacia/tproduct/442569624742-shtatnaya-magnitola-teyes-cc3l-dacia-dus) | 4+32Gb | 25 500 ₽ | 392 900 ₽ | +1441% |
| [Штатная магнитола BMW 3 Series E46 1998 - 2006 Teyes Lux One](https://teyes-sibir.ru/store/catalog/bmw/tproduct/929152189322-shtatnaya-magnitola-bmw-3-series-e46-199) | 6+128Gb | 42 900 ₽ | 55 000 ₽ | +28% |
| [Штатная магнитола Teyes CC3L Kia Borrego 2008 - 2011](https://teyes-sibir.ru/store/catalog/kia/tproduct/842373131562-shtatnaya-magnitola-teyes-cc3l-kia-borre) | 4+32Gb | 24 900 ₽ | 31 500 ₽ | +27% |
| [Штатная магнитола Teyes CC3L C Honda CR-V 4 2011-2018](https://teyes-sibir.ru/store/catalog/honda/tproduct/412590055802-shtatnaya-magnitola-teyes-cc3l-c-honda-c) | 4+32Gb | 19 900 ₽ | 25 000 ₽ | +26% |
| [Teyes CC2](https://teyes-sibir.ru/store/catalog_teyes/tproduct/775623259032-teyes-cc2) | 4+64Gb / 9 дюймов | 17 900 ₽ | 21 900 ₽ | +22% |
| [Teyes CC2](https://teyes-sibir.ru/store/catalog_teyes/tproduct/775623259032-teyes-cc2) | 4+32Gb / 10 дюймов | 16 900 ₽ | 20 900 ₽ | +24% |
| [Teyes CC2](https://teyes-sibir.ru/store/catalog_teyes/tproduct/775623259032-teyes-cc2) | 4+64Gb / 10 дюймов | 17 900 ₽ | 21 900 ₽ | +22% |
| [Штатная магнитола Teyes CC3L F2 Mazda BT-50 2011 - 2020](https://teyes-sibir.ru/store/catalog/mazda/tproduct/327987862702-shtatnaya-magnitola-teyes-cc3l-f2-mazda) | 4+32Gb | 28 900 ₽ | 35 600 ₽ | +23% |
| [Штатная магнитола Teyes CC3L A Daihatsu Rocky 2 2019 - 2021](https://teyes-sibir.ru/store/catalog/daihatsu/tproduct/498037615062-shtatnaya-magnitola-teyes-cc3l-a-daihats) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L B Daihatsu Rocky 2 2019 - 2021](https://teyes-sibir.ru/store/catalog/daihatsu/tproduct/667250451482-shtatnaya-magnitola-teyes-cc3l-b-daihats) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L Luxgen U6 Turbo 2013 - 2023](https://teyes-sibir.ru/store/catalog/luxgen/tproduct/691919931422-shtatnaya-magnitola-teyes-cc3l-luxgen-u6) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L Maxus G10 2014 - 2023](https://teyes-sibir.ru/store/catalog/maxus/tproduct/588088134232-shtatnaya-magnitola-teyes-cc3l-maxus-g10) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L F1 Maxus T60 2017-2022](https://teyes-sibir.ru/store/catalog/maxus/tproduct/186110588382-shtatnaya-magnitola-teyes-cc3l-f1-maxus) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L F2 Maxus T60 2017-2022](https://teyes-sibir.ru/store/catalog/maxus/tproduct/521647115532-shtatnaya-magnitola-teyes-cc3l-f2-maxus) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L F1 Maxus T70 2019-2021](https://teyes-sibir.ru/store/catalog/maxus/tproduct/861787586592-shtatnaya-magnitola-teyes-cc3l-f1-maxus) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L F2 Maxus T70 2019-2021](https://teyes-sibir.ru/store/catalog/maxus/tproduct/199425265702-shtatnaya-magnitola-teyes-cc3l-f2-maxus) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L MG 3 II 2013-2021](https://teyes-sibir.ru/store/catalog/mg/tproduct/792326383762-shtatnaya-magnitola-teyes-cc3l-mg-3-ii-2) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L B Volkswagen Touareg FL NF 2010 - 2018](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/316837006992-shtatnaya-magnitola-teyes-cc3l-b-volkswa) | 4+32Gb | 28 900 ₽ | 35 000 ₽ | +21% |
| [Штатная магнитола Teyes CC3L Leopaard Feiteng 2007 - 2013](https://teyes-sibir.ru/store/catalog/leopaard/tproduct/563324530712-shtatnaya-magnitola-teyes-cc3l-leopaard) | 4+32Gb | 26 900 ₽ | 32 500 ₽ | +21% |
| [Штатная магнитола Teyes CC3L Daihatsu Mira 2013 - 2017](https://teyes-sibir.ru/store/catalog/daihatsu/tproduct/209135800492-shtatnaya-magnitola-teyes-cc3l-daihatsu) | 4+32Gb | 26 200 ₽ | 31 500 ₽ | +20% |
| [Штатная магнитола Teyes CC3L L Subaru Outback 4 Legacy 5 2009-2014](https://teyes-sibir.ru/store/catalog/subaru/tproduct/474244250482-shtatnaya-magnitola-teyes-cc3l-l-subaru) | 4+32Gb | 25 900 ₽ | 31 000 ₽ | +20% |
| [Штатная магнитола Teyes LUX ONE Toyota bZ4X 2022 - 2024](https://teyes-sibir.ru/store/catalog/toyota/tproduct/141859493522-shtatnaya-magnitola-teyes-lux-one-toyota) | 4+32Gb | 29 500 ₽ | 34 500 ₽ | +17% |
| [Штатная магнитола Teyes LUX ONE Toyota bZ4X 2022 - 2024](https://teyes-sibir.ru/store/catalog/toyota/tproduct/141859493522-shtatnaya-magnitola-teyes-lux-one-toyota) | 6+128Gb | 36 000 ₽ | 43 000 ₽ | +19% |
| [Штатная магнитола Teyes CC3L Isuzu D-MAX 2017 - 2019](https://teyes-sibir.ru/store/catalog/isuzu/tproduct/359292486692-shtatnaya-magnitola-teyes-cc3l-isuzu-d-m) | 4+32Gb | 30 300 ₽ | 35 620 ₽ | +18% |
| [Штатная магнитола Teyes CC3 2K Buick Excelle 2 2009 - 2015](https://teyes-sibir.ru/store/catalog/buick/tproduct/125573273502-shtatnaya-magnitola-teyes-cc3-2k-buick-e) | 4+32Gb | 41 700 ₽ | 49 000 ₽ | +18% |
| [Штатная магнитола Teyes CC3 2K Buick Excelle 2 2009 - 2015](https://teyes-sibir.ru/store/catalog/buick/tproduct/125573273502-shtatnaya-magnitola-teyes-cc3-2k-buick-e) | 6+128Gb | 49 900 ₽ | 55 000 ₽ | +10% |
| [Штатная магнитола Teyes CC3 2K Jeep Grand Cherokee II WJ 1998 - 2004](https://teyes-sibir.ru/store/catalog/jeep/tproduct/406241125472-shtatnaya-magnitola-teyes-cc3-2k-jeep-gr) | 4+32Gb | 30 900 ₽ | 35 000 ₽ | +13% |
| [Штатная магнитола Teyes CC3 2K Jeep Grand Cherokee II WJ 1998 - 2004](https://teyes-sibir.ru/store/catalog/jeep/tproduct/406241125472-shtatnaya-magnitola-teyes-cc3-2k-jeep-gr) | 6+128Gb | 35 900 ₽ | 41 900 ₽ | +17% |
| [Штатная магнитола Teyes CC3L Isuzu D-MAX 2 2012 - 2018](https://teyes-sibir.ru/store/catalog/isuzu/tproduct/886511901882-shtatnaya-magnitola-teyes-cc3l-isuzu-d-m) | 4+32Gb | 26 200 ₽ | 30 500 ₽ | +16% |
| [Штатная магнитола Teyes CC3L Foton View 2009 - 2012](https://teyes-sibir.ru/store/catalog/foton/tproduct/689910642782-shtatnaya-magnitola-teyes-cc3l-foton-vie) | 4+32Gb | 25 500 ₽ | 29 600 ₽ | +16% |
| [Teyes CC4 Pro](https://teyes-sibir.ru/store/catalog_teyes/tproduct/735723214102-teyes-cc4-pro) | 8+128Gb | 52 900 ₽ | 57 000 ₽ | +8% |
| [Teyes CC4 Pro](https://teyes-sibir.ru/store/catalog_teyes/tproduct/735723214102-teyes-cc4-pro) | 12+256Gb | 63 900 ₽ | 74 000 ₽ | +16% |
| [Штатная магнитола Teyes CC3L Audi A3 2 8P S3 2 RS3 1 2003 - 2013](https://teyes-sibir.ru/store/catalog/audi/tproduct/781897816612-shtatnaya-magnitola-teyes-cc3l-audi-a3-2) | 4+32Gb | 25 500 ₽ | 29 500 ₽ | +16% |
| [Штатная магнитола Teyes CC3 2K BMW Mini Hatch R50 2000 - 2006](https://teyes-sibir.ru/store/catalog/bmw/tproduct/180075893732-shtatnaya-magnitola-teyes-cc3-2k-bmw-min) | 4+32Gb | 38 900 ₽ | 45 000 ₽ | +16% |
| [Штатная магнитола Teyes CC3 2K BMW Mini Hatch R50 2000 - 2006](https://teyes-sibir.ru/store/catalog/bmw/tproduct/180075893732-shtatnaya-magnitola-teyes-cc3-2k-bmw-min) | 6+128Gb | 46 900 ₽ | 51 000 ₽ | +9% |
| [Штатная магнитола Teyes CC3 2K Buick Regal 2009 - 2013](https://teyes-sibir.ru/store/catalog/buick/tproduct/411129514792-shtatnaya-magnitola-teyes-cc3-2k-buick-r) | 4+32Gb | 38 900 ₽ | 45 000 ₽ | +16% |
| [Штатная магнитола Teyes CC3 2K Buick Regal 2009 - 2013](https://teyes-sibir.ru/store/catalog/buick/tproduct/411129514792-shtatnaya-magnitola-teyes-cc3-2k-buick-r) | 6+128Gb | 46 900 ₽ | 52 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K A Buick Regal 2013 - 2017](https://teyes-sibir.ru/store/catalog/buick/tproduct/597919521742-shtatnaya-magnitola-teyes-cc3-2k-a-buick) | 4+32Gb | 38 900 ₽ | 45 000 ₽ | +16% |
| [Штатная магнитола Teyes CC3 2K A Buick Regal 2013 - 2017](https://teyes-sibir.ru/store/catalog/buick/tproduct/597919521742-shtatnaya-magnitola-teyes-cc3-2k-a-buick) | 6+128Gb | 46 900 ₽ | 51 000 ₽ | +9% |
| [Штатная магнитола Teyes CC3 2K A Opel Insignia 2013 - 2017](https://teyes-sibir.ru/store/catalog/opel/tproduct/439953734032-shtatnaya-magnitola-teyes-cc3-2k-a-opel) | 4+32Gb | 38 900 ₽ | 45 000 ₽ | +16% |
| [Штатная магнитола Teyes CC3 2K A Opel Insignia 2013 - 2017](https://teyes-sibir.ru/store/catalog/opel/tproduct/439953734032-shtatnaya-magnitola-teyes-cc3-2k-a-opel) | 6+128Gb | 46 900 ₽ | 51 000 ₽ | +9% |
| [Штатная магнитола Teyes CC3 2K B Opel Insignia 2013 - 2017](https://teyes-sibir.ru/store/catalog/opel/tproduct/846660537742-shtatnaya-magnitola-teyes-cc3-2k-b-opel) | 4+32Gb | 38 900 ₽ | 45 000 ₽ | +16% |
| [Штатная магнитола Teyes CC3 2K B Opel Insignia 2013 - 2017](https://teyes-sibir.ru/store/catalog/opel/tproduct/846660537742-shtatnaya-magnitola-teyes-cc3-2k-b-opel) | 6+128Gb | 46 900 ₽ | 51 000 ₽ | +9% |
| [Штатная магнитола Teyes CC3L GMC Yukon 3 III GMT 900 2006 - 2014](https://teyes-sibir.ru/store/catalog/gmc/tproduct/963148650852-shtatnaya-magnitola-teyes-cc3l-gmc-yukon) | 4+32Gb | 32 590 ₽ | 37 580 ₽ | +15% |
| [Штатная магнитола Teyes CC3 2K Audi Q7 4L 2005-2015](https://teyes-sibir.ru/store/catalog/audi/tproduct/995415844922-shtatnaya-magnitola-teyes-cc3-2k-audi-q7) | 4+32Gb | 49 000 ₽ | 56 000 ₽ | +14% |
| [Штатная магнитола Teyes CC3 2K Audi Q7 4L 2005-2015](https://teyes-sibir.ru/store/catalog/audi/tproduct/995415844922-shtatnaya-magnitola-teyes-cc3-2k-audi-q7) | 6+128Gb | 57 000 ₽ | 62 000 ₽ | +9% |
| [Штатная мультимедиа Teyes CC3 2K Audi Q7 4L 2005-2015](https://teyes-sibir.ru/store/catalog/audi/tproduct/446354967622-shtatnaya-multimedia-teyes-cc3-2k-audi-q) | 4+32Gb | 49 000 ₽ | 56 000 ₽ | +14% |
| [Штатная мультимедиа Teyes CC3 2K Audi Q7 4L 2005-2015](https://teyes-sibir.ru/store/catalog/audi/tproduct/446354967622-shtatnaya-multimedia-teyes-cc3-2k-audi-q) | 6+128Gb | 57 000 ₽ | 62 000 ₽ | +9% |
| [Штатная магнитола Teyes CC3 2K Jeep Grand Cherokee WK2 2010 - 2013](https://teyes-sibir.ru/store/catalog/jeep/tproduct/525500993752-shtatnaya-magnitola-teyes-cc3-2k-jeep-gr) | 4+32Gb | 31 900 ₽ | 36 000 ₽ | +13% |
| [Штатная магнитола Teyes CC3 2K Jeep Grand Cherokee WK2 2010 - 2013](https://teyes-sibir.ru/store/catalog/jeep/tproduct/525500993752-shtatnaya-magnitola-teyes-cc3-2k-jeep-gr) | 6+128Gb | 36 900 ₽ | 42 000 ₽ | +14% |
| [Teyes CC4](https://teyes-sibir.ru/store/catalog_teyes/tproduct/209607957732-teyes-cc4) | 6+64Gb | 36 900 ₽ | 41 900 ₽ | +14% |
| [Teyes CC4](https://teyes-sibir.ru/store/catalog_teyes/tproduct/209607957732-teyes-cc4) | 8+128Gb | 41 900 ₽ | 46 500 ₽ | +11% |
| [Teyes CC4 12'3](https://teyes-sibir.ru/store/catalog_teyes/tproduct/127999952853-teyes-cc4-123) | 6+64Gb | 37 500 ₽ | 42 500 ₽ | +13% |
| [Teyes CC4 12'3](https://teyes-sibir.ru/store/catalog_teyes/tproduct/127999952853-teyes-cc4-123) | 8+128Gb | 42 500 ₽ | 46 900 ₽ | +10% |
| [Штатная магнитола Teyes CC3L F2 BMW 1-Series 1 Series E88 E82 E81 E87 ](https://teyes-sibir.ru/store/catalog/bmw/tproduct/908645162542-shtatnaya-magnitola-teyes-cc3l-f2-bmw-1) | 4+32Gb | 28 800 ₽ | 32 600 ₽ | +13% |
| [Штатная магнитола Teyes CC3L Ford Ranger 2 2006-2011](https://teyes-sibir.ru/store/catalog/ford/tproduct/323869188922-shtatnaya-magnitola-teyes-cc3l-ford-rang) | 4+32Gb | 22 950 ₽ | 25 850 ₽ | +13% |
| [Штатная магнитола Teyes CC3L Ford Everest 2 2006-2011](https://teyes-sibir.ru/store/catalog/ford/tproduct/881960099292-shtatnaya-magnitola-teyes-cc3l-ford-ever) | 4+32Gb | 22 950 ₽ | 25 850 ₽ | +13% |
| [Штатная магнитола Teyes CC3L L Honda Civic 8 2005-2012](https://teyes-sibir.ru/store/catalog/honda/tproduct/866748477812-shtatnaya-magnitola-teyes-cc3l-l-honda-c) | 4+32Gb | 22 950 ₽ | 25 850 ₽ | +13% |
| [Штатная магнитола Teyes CC3L Mazda BT-50 2006-2011](https://teyes-sibir.ru/store/catalog/mazda/tproduct/149411358012-shtatnaya-magnitola-teyes-cc3l-mazda-bt) | 4+32Gb | 23 750 ₽ | 26 650 ₽ | +12% |
| [Штатная магнитола Teyes CC3L Great Wall Hover Haval H7 1 2015 - 2021](https://teyes-sibir.ru/store/catalog/greatwall/tproduct/932796073312-shtatnaya-magnitola-teyes-cc3l-great-wal) | 4+32Gb | 23 950 ₽ | 26 850 ₽ | +12% |
| [Штатная магнитола Teyes CC3L Great Wall Hover Haval H9 2014 - 2020](https://teyes-sibir.ru/store/catalog/greatwall/tproduct/390916543812-shtatnaya-magnitola-teyes-cc3l-great-wal) | 4+32Gb | 23 950 ₽ | 26 850 ₽ | +12% |
| [Штатная магнитола Teyes CC3L Great Wall Hover Haval H6 2016 - 2018](https://teyes-sibir.ru/store/catalog/greatwall/tproduct/541510087352-shtatnaya-magnitola-teyes-cc3l-great-wal) | 4+32Gb | 23 950 ₽ | 26 850 ₽ | +12% |
| [Штатная магнитола Teyes CC3L Jeep Grand Cherokee 2 1998-2004](https://teyes-sibir.ru/store/catalog/jeep/tproduct/310309678662-shtatnaya-magnitola-teyes-cc3l-jeep-gran) | 4+32Gb | 23 950 ₽ | 26 850 ₽ | +12% |
| [Штатная магнитола Teyes CC3L F1 Ford Tourneo Custom 2012-2021](https://teyes-sibir.ru/store/catalog/ford/tproduct/648738724082-shtatnaya-magnitola-teyes-cc3l-f1-ford-t) | 4+32Gb | 24 380 ₽ | 27 280 ₽ | +12% |
| [Штатная магнитола Teyes CC3L A Honda City Grace 2014-2017](https://teyes-sibir.ru/store/catalog/honda/tproduct/386135745282-shtatnaya-magnitola-teyes-cc3l-a-honda-c) | 4+32Gb | 24 380 ₽ | 27 280 ₽ | +12% |
| [Штатная магнитола Teyes CC3L B Honda City Grace 2014-2017](https://teyes-sibir.ru/store/catalog/honda/tproduct/178063539122-shtatnaya-magnitola-teyes-cc3l-b-honda-c) | 4+32Gb | 24 380 ₽ | 27 280 ₽ | +12% |
| [Штатная магнитола Teyes CC3L A Hyundai Sonata 7 LF 2014 - 2017](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/706959228472-shtatnaya-magnitola-teyes-cc3l-a-hyundai) | 4+32Gb | 24 380 ₽ | 27 280 ₽ | +12% |
| [Штатная магнитола Teyes CC3L B Hyundai Sonata 7 LF 2014 - 2017](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/397827824162-shtatnaya-magnitola-teyes-cc3l-b-hyundai) | 4+32Gb | 24 380 ₽ | 27 280 ₽ | +12% |
| [Штатная магнитола Teyes CC3 2K Ford EcoSport Eco Sport 2017 - 2023](https://teyes-sibir.ru/store/catalog/ford/tproduct/505426286992-shtatnaya-magnitola-teyes-cc3-2k-ford-ec) | 4+32Gb | 45 600 ₽ | 51 000 ₽ | +12% |
| [Штатная магнитола Teyes CC3 2K Ford EcoSport Eco Sport 2017 - 2023](https://teyes-sibir.ru/store/catalog/ford/tproduct/505426286992-shtatnaya-magnitola-teyes-cc3-2k-ford-ec) | 6+128Gb | 54 500 ₽ | 59 000 ₽ | +8% |
| [Штатная магнитола Teyes CC3L Mercedes Benz Vito 2 Viano 2 W639 2003 - ](https://teyes-sibir.ru/store/catalog/mercedes/tproduct/529107578892-shtatnaya-magnitola-teyes-cc3l-mercedes) | 4+32Gb | 24 580 ₽ | 27 480 ₽ | +12% |
| [Штатная магнитола BMW 3 Series E46 1998 - 2006 Teyes CC3L](https://teyes-sibir.ru/store/catalog/bmw/tproduct/355394800002-shtatnaya-magnitola-bmw-3-series-e46-199) | 4+32Gb | 20 600 ₽ | 23 000 ₽ | +12% |
| [Штатная магнитола Teyes CC3L Honda CR-V 2022 - 2023](https://teyes-sibir.ru/store/catalog/honda/tproduct/214035024342-shtatnaya-magnitola-teyes-cc3l-honda-cr) | 4+32Gb | 24 950 ₽ | 27 850 ₽ | +12% |
| [Штатная магнитола Teyes CC3L F1 Mercedes Benz C Class S203 CL203 W203 ](https://teyes-sibir.ru/store/catalog/mercedes/tproduct/237137465532-shtatnaya-magnitola-teyes-cc3l-f1-merced) | 4+32Gb | 24 950 ₽ | 27 850 ₽ | +12% |
| [Штатная магнитола Teyes CC3L Isuzu D-MAX MU-71 2008 - 2012](https://teyes-sibir.ru/store/catalog/isuzu/tproduct/891975849702-shtatnaya-magnitola-teyes-cc3l-isuzu-d-m) | 4+32Gb | 26 500 ₽ | 29 500 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K B Buick Regal 2013 - 2017](https://teyes-sibir.ru/store/catalog/buick/tproduct/250507453772-shtatnaya-magnitola-teyes-cc3-2k-b-buick) | 4+32Gb | 36 900 ₽ | 41 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K B Buick Regal 2013 - 2017](https://teyes-sibir.ru/store/catalog/buick/tproduct/250507453772-shtatnaya-magnitola-teyes-cc3-2k-b-buick) | 6+128Gb | 46 500 ₽ | 51 000 ₽ | +10% |
| [Штатная магнитола Teyes CC3 2K A Ford Ranger P703 2015 - 2022](https://teyes-sibir.ru/store/catalog/ford/tproduct/463091398202-shtatnaya-magnitola-teyes-cc3-2k-a-ford) | 6+128Gb | 47 700 ₽ | 53 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K A Ford Ranger P703 2015 - 2022](https://teyes-sibir.ru/store/catalog/ford/tproduct/463091398202-shtatnaya-magnitola-teyes-cc3-2k-a-ford) | 4+32Gb | 38 300 ₽ | 42 500 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K B Ford Ranger P703 2015 - 2022](https://teyes-sibir.ru/store/catalog/ford/tproduct/738716692432-shtatnaya-magnitola-teyes-cc3-2k-b-ford) | 6+128Gb | 47 700 ₽ | 53 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K B Ford Ranger P703 2015 - 2022](https://teyes-sibir.ru/store/catalog/ford/tproduct/738716692432-shtatnaya-magnitola-teyes-cc3-2k-b-ford) | 4+32Gb | 38 300 ₽ | 42 500 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Hyundai i10 2 2013 - 2016](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/409632975782-shtatnaya-magnitola-teyes-cc3l-hyundai-i) | 4+32Gb | 27 900 ₽ | 31 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K Opel Corsa 2014 - 2019](https://teyes-sibir.ru/store/catalog/opel/tproduct/890403286982-shtatnaya-magnitola-teyes-cc3-2k-opel-co) | 4+32Gb | 37 800 ₽ | 42 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K Opel Corsa 2014 - 2019](https://teyes-sibir.ru/store/catalog/opel/tproduct/890403286982-shtatnaya-magnitola-teyes-cc3-2k-opel-co) | 6+128Gb | 47 200 ₽ | 52 400 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Toyota Avalon 4 IV XX40 2012 - 2018](https://teyes-sibir.ru/store/catalog/toyota/tproduct/884201649132-shtatnaya-magnitola-teyes-cc3l-toyota-av) | 4+32Gb | 28 800 ₽ | 32 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Subaru BRZ LHD RHD 2012 - 2016](https://teyes-sibir.ru/store/catalog/toyota/tproduct/164162965842-shtatnaya-magnitola-teyes-cc3l-subaru-br) | 4+32Gb | 25 200 ₽ | 28 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K F3 Volkswagen Scirocco 3 III Mk3 2008 -](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/379373769712-shtatnaya-magnitola-teyes-cc3-2k-f3-volk) | 4+32Gb | 36 900 ₽ | 41 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K F3 Volkswagen Scirocco 3 III Mk3 2008 -](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/379373769712-shtatnaya-magnitola-teyes-cc3-2k-f3-volk) | 6+128Gb | 46 300 ₽ | 51 300 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K F4 Volkswagen Scirocco 3 III Mk3 2008 -](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/711613892602-shtatnaya-magnitola-teyes-cc3-2k-f4-volk) | 4+32Gb | 36 700 ₽ | 40 700 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K F4 Volkswagen Scirocco 3 III Mk3 2008 -](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/711613892602-shtatnaya-magnitola-teyes-cc3-2k-f4-volk) | 6+128Gb | 45 900 ₽ | 51 000 ₽ | +11% |
| [Штатная магнитола Teyes CC3L L Jeep Wrangler 3 2010-2018](https://teyes-sibir.ru/store/catalog/jeep/tproduct/769816976162-shtatnaya-magnitola-teyes-cc3l-l-jeep-wr) | 4+32Gb | 30 700 ₽ | 34 100 ₽ | +11% |
| [Штатная магнитола Teyes CC3L A Toyota Crown 12 S180 1999 - 2008](https://teyes-sibir.ru/store/catalog/toyota/tproduct/107708532692-shtatnaya-magnitola-teyes-cc3l-a-toyota) | 4+32Gb | 29 800 ₽ | 33 100 ₽ | +11% |
| [Штатная магнитола Teyes CC3L B Toyota Crown 12 S180 1999 - 2008](https://teyes-sibir.ru/store/catalog/toyota/tproduct/907626686842-shtatnaya-magnitola-teyes-cc3l-b-toyota) | 4+32Gb | 29 800 ₽ | 33 100 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Seat Ibiza 2017 - 2020](https://teyes-sibir.ru/store/catalog/seat/tproduct/737305472232-shtatnaya-magnitola-teyes-cc3l-seat-ibiz) | 4+32Gb | 26 200 ₽ | 29 100 ₽ | +11% |
| [Штатная магнитола Teyes CC3L F4 Volkswagen Scirocco 3 III Mk3 2008-201](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/457648737782-shtatnaya-magnitola-teyes-cc3l-f4-volksw) | 4+32Gb | 26 200 ₽ | 29 100 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K Ford Expedition 3 2006 - 2017](https://teyes-sibir.ru/store/catalog/ford/tproduct/275847684012-shtatnaya-magnitola-teyes-cc3-2k-ford-ex) | 4+32Gb | 38 900 ₽ | 43 200 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K Ford Expedition 3 2006 - 2017](https://teyes-sibir.ru/store/catalog/ford/tproduct/275847684012-shtatnaya-magnitola-teyes-cc3-2k-ford-ex) | 6+128Gb | 48 400 ₽ | 53 700 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K F5 Volkswagen Scirocco 3 III Mk3 2008 -](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/144268904452-shtatnaya-magnitola-teyes-cc3-2k-f5-volk) | 4+32Gb | 38 500 ₽ | 42 700 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K F5 Volkswagen Scirocco 3 III Mk3 2008 -](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/144268904452-shtatnaya-magnitola-teyes-cc3-2k-f5-volk) | 6+128Gb | 48 000 ₽ | 53 300 ₽ | +11% |
| [Штатная магнитола Teyes CC3L B Lexus ES350 5 V XV40 2006 - 2012](https://teyes-sibir.ru/store/catalog/lexus/tproduct/684081390542-shtatnaya-magnitola-teyes-cc3l-b-lexus-e) | 4+32Gb | 31 700 ₽ | 35 200 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K A Ford Explorer 5 2011 - 2019](https://teyes-sibir.ru/store/catalog/ford/tproduct/823910915222-shtatnaya-magnitola-teyes-cc3-2k-a-ford) | 4+32Gb | 57 100 ₽ | 63 400 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K A Ford Explorer 5 2011 - 2019](https://teyes-sibir.ru/store/catalog/ford/tproduct/823910915222-shtatnaya-magnitola-teyes-cc3-2k-a-ford) | 6+128Gb | 66 200 ₽ | 73 500 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Hyundai i20 2012-2014](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/470518471472-shtatnaya-magnitola-teyes-cc3l-hyundai-i) | 4+32Gb | 26 300 ₽ | 29 200 ₽ | +11% |
| [Штатная магнитола Teyes CC3L L Honda BRV 2015-2019](https://teyes-sibir.ru/store/catalog/honda/tproduct/301666591462-shtatnaya-magnitola-teyes-cc3l-l-honda-b) | 4+32Gb | 25 400 ₽ | 28 200 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Hyundai H350 2015 - 2021](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/931537049152-shtatnaya-magnitola-teyes-cc3l-hyundai-h) | 4+32Gb | 25 400 ₽ | 28 200 ₽ | +11% |
| [Штатная магнитола Teyes CC3L R Hyundai Venue 2019 - 2020](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/581573205702-shtatnaya-magnitola-teyes-cc3l-r-hyundai) | 4+32Gb | 25 400 ₽ | 28 200 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Hyundai i10 3 Right hand driver 2019 - 20](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/344468764792-shtatnaya-magnitola-teyes-cc3l-hyundai-i) | 4+32Gb | 25 400 ₽ | 28 200 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K Fiat Doblo 2 II 263 2009 - 2015](https://teyes-sibir.ru/store/catalog/citroen/tproduct/618515411372-shtatnaya-magnitola-teyes-cc3-2k-fiat-do) | 4+32Gb | 39 100 ₽ | 43 400 ₽ | +11% |
| [Штатная магнитола Teyes CC3 2K Fiat Doblo 2 II 263 2009 - 2015](https://teyes-sibir.ru/store/catalog/citroen/tproduct/618515411372-shtatnaya-magnitola-teyes-cc3-2k-fiat-do) | 6+128Gb | 48 600 ₽ | 53 900 ₽ | +11% |
| [Штатная магнитола Teyes CC3L F5 Volkswagen Scirocco 3 III Mk3 2008-201](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/717590545372-shtatnaya-magnitola-teyes-cc3l-f5-volksw) | 4+32Gb | 28 200 ₽ | 31 300 ₽ | +11% |
| [Штатная магнитола Teyes CC3L F1 Lexus LS430 2000-2006](https://teyes-sibir.ru/store/catalog/lexus/tproduct/912467630502-shtatnaya-magnitola-teyes-cc3l-f1-lexus) | 4+32Gb | 31 000 ₽ | 34 400 ₽ | +11% |
| [Штатная магнитола Teyes CC3L F2 Lexus LS430 2000-2006](https://teyes-sibir.ru/store/catalog/lexus/tproduct/492232833112-shtatnaya-magnitola-teyes-cc3l-f2-lexus) | 4+32Gb | 31 000 ₽ | 34 400 ₽ | +11% |
| [Штатная магнитола Teyes CC3L F3 Volkswagen Scirocco 3 III Mk3 2008-201](https://teyes-sibir.ru/store/catalog/volkswagen/tproduct/376245184512-shtatnaya-magnitola-teyes-cc3l-f3-volksw) | 4+32Gb | 26 500 ₽ | 29 400 ₽ | +11% |
| [Штатная магнитола Teyes CC3L F1 Toyota Celsior 2000-2006](https://teyes-sibir.ru/store/catalog/toyota/tproduct/491668147892-shtatnaya-magnitola-teyes-cc3l-f1-toyota) | 4+32Gb | 32 000 ₽ | 35 500 ₽ | +11% |
| [Штатная магнитола Teyes CC3L F2 Toyota Celsior 2000-2006](https://teyes-sibir.ru/store/catalog/toyota/tproduct/653673931912-shtatnaya-magnitola-teyes-cc3l-f2-toyota) | 4+32Gb | 32 000 ₽ | 35 500 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Chevrolet Aveo 2006-2012 Nexia 2020-2022](https://teyes-sibir.ru/store/catalog/chevrolet/tproduct/902926016662-shtatnaya-magnitola-teyes-cc3l-chevrolet) | 4+32Gb | 26 600 ₽ | 29 500 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Honda Accord 9 2012-2018](https://teyes-sibir.ru/store/catalog/honda/tproduct/750442880112-shtatnaya-magnitola-teyes-cc3l-honda-acc) | 4+32Gb | 28 500 ₽ | 31 600 ₽ | +11% |
| [Штатная магнитола Teyes CC3L A Lexus ES350 5 V XV40 2006 - 2012](https://teyes-sibir.ru/store/catalog/lexus/tproduct/382160437632-shtatnaya-magnitola-teyes-cc3l-a-lexus-e) | 4+32Gb | 31 400 ₽ | 34 800 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Honda Odyssey 3 2003-2008](https://teyes-sibir.ru/store/catalog/honda/tproduct/614200179572-shtatnaya-magnitola-teyes-cc3l-honda-ody) | 4+32Gb | 25 900 ₽ | 28 700 ₽ | +11% |
| [Штатная магнитола Teyes CC3L L Toyota Aqua 2011-2017](https://teyes-sibir.ru/store/catalog/toyota/tproduct/490724266212-shtatnaya-magnitola-teyes-cc3l-l-toyota) | 4+32Gb | 26 900 ₽ | 29 800 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Toyota ВB 2 QNC20 2005 - 2016](https://teyes-sibir.ru/store/catalog/toyota/tproduct/849018986702-shtatnaya-magnitola-teyes-cc3l-toyota-vb) | 4+32Gb | 26 900 ₽ | 29 800 ₽ | +11% |
| [Штатная магнитола Teyes CC3L L Kia Sonet 2020 - 2022](https://teyes-sibir.ru/store/catalog/kia/tproduct/363392052072-shtatnaya-magnitola-teyes-cc3l-l-kia-son) | 4+32Gb | 26 000 ₽ | 28 800 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Mazda 6 III GJ GL 2018 - 2021](https://teyes-sibir.ru/store/catalog/mazda/tproduct/344500927452-shtatnaya-magnitola-teyes-cc3l-mazda-6-i) | 4+32Gb | 26 950 ₽ | 29 850 ₽ | +11% |
| [Штатная магнитола Teyes CC3L F1 Foton View G7 G9 MP-X S 2013 - 2018](https://teyes-sibir.ru/store/catalog/foton/tproduct/633875925372-shtatnaya-magnitola-teyes-cc3l-f1-foton) | 4+32Gb | 27 900 ₽ | 30 900 ₽ | +11% |
| [Штатная магнитола Teyes CC3L F2 Foton View G7 G9 MP-X S 2013 - 2018](https://teyes-sibir.ru/store/catalog/foton/tproduct/325152010482-shtatnaya-magnitola-teyes-cc3l-f2-foton) | 4+32Gb | 27 900 ₽ | 30 900 ₽ | +11% |
| [Штатная магнитола Teyes CC3L R Honda Fit GD Jazz GD 2001 - 2008](https://teyes-sibir.ru/store/catalog/honda/tproduct/927672156742-shtatnaya-magnitola-teyes-cc3l-r-honda-f) | 4+32Gb | 26 100 ₽ | 28 900 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Hyundai i10 2007 - 2013](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/394034032002-shtatnaya-magnitola-teyes-cc3l-hyundai-i) | 4+32Gb | 26 100 ₽ | 28 900 ₽ | +11% |
| [Штатная магнитола Teyes CC3L A Hyundai Veloster FS 2011 - 2017](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/870092736462-shtatnaya-magnitola-teyes-cc3l-a-hyundai) | 4+32Gb | 26 100 ₽ | 28 900 ₽ | +11% |
| [Штатная магнитола Teyes CC3L Citroen C3 2022 - 2023](https://teyes-sibir.ru/store/catalog/citroen/tproduct/839653672932-shtatnaya-magnitola-teyes-cc3l-citroen-c) | 4+32Gb | 28 500 ₽ | 31 500 ₽ | +11% |
| [Камеры кругового обзора 360 для Teyes CC4 Pro](https://teyes-sibir.ru/store/camera/tproduct/900000000001-kamery-360-teyes-cc4-pro) | – | 19 500 ₽ | 21 500 ₽ | +10% |
| [Штатная магнитола Teyes CC3L Skoda Octavia Fabia 2](https://teyes-sibir.ru/store/catalog/skoda/tproduct/978434211142-shtatnaya-magnitola-teyes-cc3l-skoda-oct) | 4+32Gb | 26 500 ₽ | 29 000 ₽ | +9% |
| [Штатная магнитола Teyes CC3 2K FAW Besturn B50 2009 - 2014](https://teyes-sibir.ru/store/catalog/faw/tproduct/152860113722-shtatnaya-magnitola-teyes-cc3-2k-faw-bes) | 4+32Gb | 36 600 ₽ | 39 500 ₽ | +8% |
| [Штатная магнитола Teyes CC3 2K FAW Besturn B50 2009 - 2014](https://teyes-sibir.ru/store/catalog/faw/tproduct/152860113722-shtatnaya-magnitola-teyes-cc3-2k-faw-bes) | 6+128Gb | 45 500 ₽ | 49 500 ₽ | +9% |
| [Штатная магнитола Teyes CC3L Geely Emgrand Vision X6 2014 - 2020](https://teyes-sibir.ru/store/catalog/geely/tproduct/773887651662-shtatnaya-magnitola-teyes-cc3l-geely-emg) | 4+32Gb | 23 950 ₽ | 25 850 ₽ | +8% |
| [Штатная магнитола Teyes CC3L Nissan Patrol 6 Y62 2010 - 2020](https://teyes-sibir.ru/store/catalog/nissan/tproduct/406638954142-shtatnaya-magnitola-teyes-cc3l-nissan-pa) | 4+32Gb | 26 900 ₽ | 29 000 ₽ | +8% |
| [Штатная магнитола Teyes CC3 2K Ford EcoSport Eco Sport 2014 - 2018](https://teyes-sibir.ru/store/catalog/ford/tproduct/962623036452-shtatnaya-magnitola-teyes-cc3-2k-ford-ec) | 4+32Gb | 47 500 ₽ | 51 000 ₽ | +7% |
| [Штатная магнитола Teyes CC3 2K Ford EcoSport Eco Sport 2014 - 2018](https://teyes-sibir.ru/store/catalog/ford/tproduct/962623036452-shtatnaya-magnitola-teyes-cc3-2k-ford-ec) | 6+128Gb | 56 500 ₽ | 59 000 ₽ | +4% |
| [Штатная магнитола Teyes CC3 2K Isuzu D-MAX 2 2012 - 2018](https://teyes-sibir.ru/store/catalog/isuzu/tproduct/122997278942-shtatnaya-magnitola-teyes-cc3-2k-isuzu-d) | 4+32Gb | 47 500 ₽ | 51 000 ₽ | +7% |
| [Штатная магнитола Teyes CC3 2K Isuzu D-MAX 2 2012 - 2018](https://teyes-sibir.ru/store/catalog/isuzu/tproduct/122997278942-shtatnaya-magnitola-teyes-cc3-2k-isuzu-d) | 6+128Gb | 55 000 ₽ | 59 000 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Mitsubishi Pajero Sport 2 L200 4 Triton 2](https://teyes-sibir.ru/store/catalog/mitsubishi/tproduct/413455401202-shtatnaya-magnitola-teyes-cc3l-mitsubish) | 4+32Gb | 26 000 ₽ | 27 900 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Nissan Navara 3 D40 2004 - 2010](https://teyes-sibir.ru/store/catalog/nissan/tproduct/719691998472-shtatnaya-magnitola-teyes-cc3l-nissan-na) | 4+32Gb | 26 200 ₽ | 28 100 ₽ | +7% |
| [Штатная магнитола Teyes CC3L A Mazda 6 Atenza 3 GJ 2012 - 2015](https://teyes-sibir.ru/store/catalog/mazda/tproduct/945564571752-shtatnaya-magnitola-teyes-cc3l-a-mazda-6) | 4+32Gb | 26 700 ₽ | 28 600 ₽ | +7% |
| [Штатная магнитола Teyes CC3L AB F1 Nissan X-Trail 3 2013-2022](https://teyes-sibir.ru/store/catalog/nissan/tproduct/579795795672-shtatnaya-magnitola-teyes-cc3l-ab-f1-nis) | 4+32Gb | 26 800 ₽ | 28 700 ₽ | +7% |
| [Штатная магнитола Teyes CC3L B Mitsubishi Outlander 2 CW0W 2005 - 2013](https://teyes-sibir.ru/store/catalog/mitsubishi/tproduct/613522408332-shtatnaya-magnitola-teyes-cc3l-b-mitsubi) | 4+32Gb | 27 100 ₽ | 29 000 ₽ | +7% |
| [Штатная магнитола Teyes CC3L L Nissan Patrol V 5 Y61 2004 - 2021](https://teyes-sibir.ru/store/catalog/nissan/tproduct/796131389812-shtatnaya-magnitola-teyes-cc3l-l-nissan) | 4+32Gb | 27 100 ₽ | 29 000 ₽ | +7% |
| [Штатная магнитола Teyes CC3L L Kia RIO 4 K3 2011 - 2015](https://teyes-sibir.ru/store/catalog/kia/tproduct/626813425512-shtatnaya-magnitola-teyes-cc3l-l-kia-rio) | 4+32Gb | 25 700 ₽ | 27 500 ₽ | +7% |
| [Штатная магнитола Teyes CC3L R Kia RIO 4 K3 2011 - 2015](https://teyes-sibir.ru/store/catalog/kia/tproduct/451054231372-shtatnaya-magnitola-teyes-cc3l-r-kia-rio) | 4+32Gb | 25 700 ₽ | 27 500 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Peugeot 408 1 308 1 T7 2007 - 2020](https://teyes-sibir.ru/store/catalog/peugeot/tproduct/255495162022-shtatnaya-magnitola-teyes-cc3l-peugeot-4) | 4+32Gb | 27 200 ₽ | 29 100 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Peugeot 408 2014 - 2018](https://teyes-sibir.ru/store/catalog/peugeot/tproduct/575813402402-shtatnaya-magnitola-teyes-cc3l-peugeot-4) | 4+32Gb | 27 200 ₽ | 29 100 ₽ | +7% |
| [Штатная магнитола Teyes CC3L L Hyundai Tucson 3 2015 - 2018](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/726667493652-shtatnaya-magnitola-teyes-cc3l-l-hyundai) | 4+32Gb | 25 900 ₽ | 27 700 ₽ | +7% |
| [Штатная магнитола Teyes CC3L B Peugeot 308 T9 308S 2013 - 2017](https://teyes-sibir.ru/store/catalog/peugeot/tproduct/913936287412-shtatnaya-magnitola-teyes-cc3l-b-peugeot) | 4+32Gb | 28 800 ₽ | 30 800 ₽ | +7% |
| [Штатная магнитола Teyes CC3L B Mazda 6 Atenza 3 GJ 2012 - 2015](https://teyes-sibir.ru/store/catalog/mazda/tproduct/776067530242-shtatnaya-magnitola-teyes-cc3l-b-mazda-6) | 4+32Gb | 27 500 ₽ | 29 400 ₽ | +7% |
| [Штатная магнитола Teyes CC3L A Nissan Teana J33 3 2013 - 2015](https://teyes-sibir.ru/store/catalog/nissan/tproduct/935384669972-shtatnaya-magnitola-teyes-cc3l-a-nissan) | 4+32Gb | 27 500 ₽ | 29 400 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Hyundai Sonata 2001 - 2012](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/717834980972-shtatnaya-magnitola-teyes-cc3l-hyundai-s) | 4+32Gb | 26 100 ₽ | 27 900 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Nissan Navara 3 D40 2004 - 2010](https://teyes-sibir.ru/store/catalog/nissan/tproduct/426202904752-shtatnaya-magnitola-teyes-cc3l-nissan-na) | 4+32Gb | 27 700 ₽ | 29 600 ₽ | +7% |
| [Штатная магнитола Teyes CC3L A Lexus GX470 GX 470 J120 2002 - 2009](https://teyes-sibir.ru/store/catalog/lexus/tproduct/590115002532-shtatnaya-magnitola-teyes-cc3l-a-lexus-g) | 4+32Gb | 27 900 ₽ | 29 800 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Lexus GX470 GX 470 J120 2002 - 2009](https://teyes-sibir.ru/store/catalog/lexus/tproduct/190838983052-shtatnaya-magnitola-teyes-cc3l-lexus-gx4) | 4+32Gb | 27 900 ₽ | 29 800 ₽ | +7% |
| [Штатная магнитола Teyes CC3L F1 Nissan Patrol 6 Y62 2010 - 2020](https://teyes-sibir.ru/store/catalog/nissan/tproduct/888847813212-shtatnaya-magnitola-teyes-cc3l-f1-nissan) | 4+32Gb | 27 900 ₽ | 29 800 ₽ | +7% |
| [Штатная магнитола Teyes CC3L B Nissan Teana J33 3 2013 - 2015](https://teyes-sibir.ru/store/catalog/nissan/tproduct/446999803652-shtatnaya-magnitola-teyes-cc3l-b-nissan) | 4+32Gb | 28 200 ₽ | 30 100 ₽ | +7% |
| [Штатная магнитола Teyes CC3L A Kia Cerato 3 2013 - 2020](https://teyes-sibir.ru/store/catalog/kia/tproduct/123332668812-shtatnaya-magnitola-teyes-cc3l-a-kia-cer) | 4+32Gb | 26 800 ₽ | 28 600 ₽ | +7% |
| [Штатная магнитола Teyes CC3L B Kia Cerato 3 2013 - 2020](https://teyes-sibir.ru/store/catalog/kia/tproduct/511186024402-shtatnaya-magnitola-teyes-cc3l-b-kia-cer) | 4+32Gb | 26 800 ₽ | 28 600 ₽ | +7% |
| [Штатная магнитола Teyes CC3L F2 Hyundai H1 II 2 TQ 2015 - 2021](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/384683042652-shtatnaya-magnitola-teyes-cc3l-f2-hyunda) | 4+32Gb | 27 000 ₽ | 28 800 ₽ | +7% |
| [Штатная магнитола Teyes CC3L C F1 NissanX-Trail 3 2013-2022](https://teyes-sibir.ru/store/catalog/nissan/tproduct/365204367812-shtatnaya-magnitola-teyes-cc3l-c-f1-niss) | 4+32Gb | 28 600 ₽ | 30 500 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Nissan X-Trail 4 2021](https://teyes-sibir.ru/store/catalog/nissan/tproduct/891629751172-shtatnaya-magnitola-teyes-cc3l-nissan-x) | 4+32Gb | 28 600 ₽ | 30 500 ₽ | +7% |
| [Штатная магнитола Teyes CC3L R Kia Sonet 2020 - 2022](https://teyes-sibir.ru/store/catalog/kia/tproduct/414506933332-shtatnaya-magnitola-teyes-cc3l-r-kia-son) | 4+32Gb | 27 100 ₽ | 28 900 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Mitsubishi L200 5 2018 - 2021](https://teyes-sibir.ru/store/catalog/mitsubishi/tproduct/139284971812-shtatnaya-magnitola-teyes-cc3l-mitsubish) | 4+32Gb | 29 000 ₽ | 30 900 ₽ | +7% |
| [Штатная магнитола Teyes CC3L C Kia Cerato 3 2013 - 2020](https://teyes-sibir.ru/store/catalog/kia/tproduct/333246351262-shtatnaya-magnitola-teyes-cc3l-c-kia-cer) | 4+32Gb | 27 500 ₽ | 29 300 ₽ | +7% |
| [Штатная магнитола Teyes CC3L Honda Crossroad 2007-2010](https://teyes-sibir.ru/store/catalog/honda/tproduct/734438663432-shtatnaya-magnitola-teyes-cc3l-honda-cro) | 4+32Gb | 30 900 ₽ | 32 900 ₽ | +6% |
| [Штатная магнитола Teyes CC3L F2 Peugeot 108 2014 - 2021](https://teyes-sibir.ru/store/catalog/peugeot/tproduct/222478286552-shtatnaya-magnitola-teyes-cc3l-f2-peugeo) | 4+32Gb | 29 400 ₽ | 31 300 ₽ | +6% |
| [Штатная магнитола Teyes CC3 2K Chevrolet TrailBlazer 2 2012 - 2016](https://teyes-sibir.ru/store/catalog/chevrolet/tproduct/593778154092-shtatnaya-magnitola-teyes-cc3-2k-chevrol) | 4+32Gb | 46 500 ₽ | 49 500 ₽ | +6% |
| [Штатная магнитола Teyes CC3 2K Chevrolet TrailBlazer 2 2012 - 2016](https://teyes-sibir.ru/store/catalog/chevrolet/tproduct/593778154092-shtatnaya-magnitola-teyes-cc3-2k-chevrol) | 6+128Gb | 56 500 ₽ | 59 500 ₽ | +5% |
| [Штатная магнитола Teyes CC3L L Hyundai Venue 2019 - 2020](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/863278824172-shtatnaya-magnitola-teyes-cc3l-l-hyundai) | 4+32Gb | 26 600 ₽ | 28 300 ₽ | +6% |
| [Штатная магнитола Teyes CC3L R Hyundai Tucson 3 2015 - 2018](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/577898915002-shtatnaya-magnitola-teyes-cc3l-r-hyundai) | 4+32Gb | 28 200 ₽ | 30 000 ₽ | +6% |
| [Штатная магнитола Teyes CC3L Nissan Patrol 6 VI Y62 2010 - 2019](https://teyes-sibir.ru/store/catalog/nissan/tproduct/476807719302-shtatnaya-magnitola-teyes-cc3l-nissan-pa) | 4+32Gb | 30 000 ₽ | 31 900 ₽ | +6% |
| [Штатная магнитола Teyes CC3L Hyundai i10 III 3 LHD 2019 - 2023](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/897871154572-shtatnaya-magnitola-teyes-cc3l-hyundai-i) | 4+32Gb | 24 000 ₽ | 25 500 ₽ | +6% |
| [Штатная магнитола Teyes CC3L Nissan Terra Xterra 2018 - 2022](https://teyes-sibir.ru/store/catalog/nissan/tproduct/996392448832-shtatnaya-magnitola-teyes-cc3l-nissan-te) | 4+32Gb | 28 900 ₽ | 30 600 ₽ | +6% |
| [Штатная магнитола Teyes CC3L AB Hyundai Tucson 2 2009-2015](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/417128553672-shtatnaya-magnitola-teyes-cc3l-ab-hyunda) | 4+32Gb | 29 100 ₽ | 30 730 ₽ | +6% |
| [Штатная магнитола Teyes CC3L C Hyundai Tucson 2 2009-2015](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/536422959962-shtatnaya-magnitola-teyes-cc3l-c-hyundai) | 4+32Gb | 29 100 ₽ | 30 730 ₽ | +6% |
| [Штатная магнитола Teyes CC3L Hyundai Azera 2014 - 2015](https://teyes-sibir.ru/store/catalog/hyundai/tproduct/555257818772-shtatnaya-magnitola-teyes-cc3l-hyundai-a) | 4+32Gb | 32 600 ₽ | 34 300 ₽ | +5% |
| [Штатная магнитола Teyes CC3L B Fiat Ducato 3 2006 - 2022](https://teyes-sibir.ru/store/catalog/fiat/tproduct/725624884942-shtatnaya-magnitola-teyes-cc3l-b-fiat-du) | 4+32Gb | 29 000 ₽ | 30 500 ₽ | +5% |
| [Штатная магнитола Teyes CC3L BYD L3 2010 - 2015](https://teyes-sibir.ru/store/catalog/byd/tproduct/516806233342-shtatnaya-magnitola-teyes-cc3l-byd-l3-20) | 4+32Gb | 29 900 ₽ | 31 400 ₽ | +5% |
| [Штатная магнитола Teyes CC3L Chery Arrizo 5 2010 - 2022](https://teyes-sibir.ru/store/catalog/chery/tproduct/541292781182-shtatnaya-magnitola-teyes-cc3l-chery-arr) | 4+32Gb | 30 500 ₽ | 32 000 ₽ | +5% |
| [Штатная магнитола Teyes CC3L Kia Ray 2011 - 2017](https://teyes-sibir.ru/store/catalog/kia/tproduct/638220015802-shtatnaya-magnitola-teyes-cc3l-kia-ray-2) | 4+32Gb | 33 600 ₽ | 35 230 ₽ | +5% |
| [Штатная магнитола Teyes CC3L F3 Chevrolet Malibu 9 2015 - 2022](https://teyes-sibir.ru/store/catalog/chevrolet/tproduct/253872867732-shtatnaya-magnitola-teyes-cc3l-f3-chevro) | 4+32Gb | 29 300 ₽ | 30 600 ₽ | +4% |

## Что нужно от вас
1. Правильная цена Dacia Duster вместо 392 900 ₽.
2. Безнал для остальных 5 031 товара: вписать в админке или одна наценка в процентах на всё.
3. Глянуть таблицу из раздела 4: везде ли там действительно безнал.
