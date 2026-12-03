# «Звук на Волге» заведён в завод: дальше вы проходите онбординг сами, как заказчик

Клиент уже в системе, у него свой кабинет. Первую часть онбординга (компания, правила, нейросеть) можно пройти уже сегодня. Чтобы заказчик сам указал каналы и сам дал системе доступы, нужно доделать 12 шагов, это около 60 часов. План разобрал Codex: он вёл последние доработки завода. Ниже 5 вопросов с вариантами, ответьте буквами, например **1А 2А 3А 4Б 5А**. Синяя рамка – мой совет.

<style>
.vr{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:14px 0 30px;width:min(1180px,calc(100vw - 32px));position:relative;left:50%;transform:translateX(-50%)}
.vr.two{grid-template-columns:repeat(2,1fr);width:min(840px,calc(100vw - 32px))}
@media(max-width:860px){.vr,.vr.two{grid-template-columns:1fr}}
.v{border:1px solid var(--ln);border-radius:14px;background:var(--card);padding:12px}
.v.rec{border-color:var(--ac);box-shadow:0 0 0 2px var(--ac)}
.v h4{margin:0 0 10px;font-size:17px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.v h4 b{display:inline-flex;width:30px;height:30px;border-radius:9px;background:var(--ac);color:#fff;align-items:center;justify-content:center;font-size:16px;flex:none}
.v h4 em{flex-basis:100%;order:-1;font-style:normal;font-size:12px;font-weight:700;color:var(--ac);text-transform:uppercase;letter-spacing:.04em}
.v>p{font-size:14px;margin:9px 0 0;color:var(--mut)}.v>p b{color:var(--tx)}
.s{background:#0f1216;border-radius:10px;padding:12px;min-height:170px;color:#dfe3e8;font-size:13px;position:relative;overflow:hidden}
.s .t{font-size:11px;color:#8b93a0;margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em}
.bub{background:#2b5278;border-radius:12px 12px 12px 3px;padding:7px 10px;display:inline-block;margin:3px 0;max-width:92%}
.inp{background:#1c2128;border:1px solid #333a44;border-radius:7px;padding:6px 8px;margin:5px 0;color:#9aa3ae}
.btn{background:#3d6fd8;color:#fff;border-radius:7px;padding:6px 10px;display:inline-block;margin-top:6px;font-weight:600}
.ok{color:#5fd38d;font-weight:700}.bad{color:#ff8a7a;font-weight:700}
.ap1{opacity:0;animation:ap 6s infinite}.ap2{opacity:0;animation:ap 6s 1.2s infinite}.ap3{opacity:0;animation:ap 6s 2.4s infinite}.ap4{opacity:0;animation:ap 6s 3.6s infinite}
@keyframes ap{0%,8%{opacity:0;transform:translateY(4px)}14%,88%{opacity:1;transform:none}100%{opacity:0}}
.steps{display:flex;gap:4px;margin:6px 0 10px}.steps i{flex:1;height:6px;border-radius:3px;background:#333a44;font-style:normal}
.steps i.f{animation:fl 6s infinite}.steps i:nth-child(2).f{animation-delay:.8s}.steps i:nth-child(3).f{animation-delay:1.6s}.steps i:nth-child(4).f{animation-delay:2.4s}.steps i:nth-child(5).f{animation-delay:3.2s}.steps i:nth-child(6).f{animation-delay:4s}
@keyframes fl{0%,10%{background:#333a44}18%,92%{background:#5fd38d}100%{background:#333a44}}
.row{display:flex;justify-content:space-between;gap:6px;padding:4px 0;border-bottom:1px solid #222831}
.flow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px}.flow span{background:#1c2128;border:1px solid #333a44;border-radius:7px;padding:5px 8px}
</style>

## Что уже сделано

- **Клиент заведён** в заводе: «Звук на Волге», teyes-yar.ru, регион Ярославль. Включён режим «без одобрения не выкладывать» – ничего не уйдёт без «да».
- **Кабинет заказчика:** zavod.сеоконтентзавод.рф/zvuk-na-volge, логин zvuk-na-volge. Пароль лежит в файле `~/.config/zavod/klienty/zvuk-na-volge.txt` на маке. Вход проверен, пульт владельца для этого входа закрыт.
- **Красный список** «Звука на Волге» уже был в заводе и подключён к клиенту: «недорого», «автомагнитола», «сигналка» и прочие стоп-слова.
- **«Проекты»:** строка «Звук на Волге» со статусом «Знакомство», в ней три канала и откуда ждём доступы.
- **Сайт проверен снаружи:** teyes-yar.ru собран на Astro и стоит на своём сервере в cloud.ru, блог /blog/ открывается. Значит, статью выкладывают не в CMS, а через исходники сайта – см. вопрос 4.

Сам я ничего не заполнял, только то, что решает студия. Каналы, факты о компании, доступы и нейросеть вносите вы как заказчик.

## Что можно пройти уже сегодня

1. Войти в кабинет /zvuk-na-volge.
2. Вкладка «Знакомство»: нажать «Поискать в интернете», подтвердить найденное или ответить сами. Можно созвоном с Евой.
3. Вкладка «Настройки»: о компании, чего не писать, дни выхода.
4. Вкладка «Нейросеть»: чем пишет завод.

Каналы и доступы в кабинете пока не вводятся – это шаги ниже.

## Вопрос 1. Как заказчик попадает в систему

<div class="vr">
<div class="v rec"><h4><em>Совет</em><b>А</b>Ссылка-приглашение</h4><div class="s"><div class="t">Мессенджер заказчика</div><div class="bub ap1">Вот вход в завод: zavod…/vhod#приглашение</div><div class="inp ap2">Придумайте пароль: ••••••••</div><div class="ap3">☑ Согласен с политикой</div><div class="btn ap4">Войти в кабинет →</div></div><p><b>Шаги 1, 2а, 2б: 18 ч ≈ 18 000 ₽.</b> Вы жмёте «Пригласить», копируете ссылку и отправляете в мессенджер. Ссылка одноразовая, живёт 7 дней, пароль заказчик ставит сам.</p></div>
<div class="v"><h4><b>Б</b>Письмо на почту</h4><div class="s"><div class="t">Почта заказчика</div><div class="ap1">✉ Завод AI сфера</div><div class="ap2" style="margin-top:6px">Вас пригласили вести контент «Звук на Волге»</div><div class="btn ap3">Принять приглашение</div></div><p><b>А + 4 ч ≈ 22 000 ₽.</b> То же самое, но система сама шлёт письмо. Нужна почтовая служба и защита от попадания в спам.</p></div>
<div class="v"><h4><b>В</b>Регистрация на сайте</h4><div class="s"><div class="t">Сайт завода</div><div class="ap1">Контент-завод для вашего бизнеса</div><div class="inp ap2">Компания · почта · пароль</div><div class="ap3">Тариф: ○ Старт ● Бизнес</div><div class="btn ap4">Начать</div></div><p><b>А + 20–30 ч.</b> Для продаж, когда систему будут ставить другие. Нужны оплата и тарифы. Это позже, не сейчас.</p></div>
</div>

## Вопрос 2. Как выглядит онбординг в кабинете

<div class="vr two">
<div class="v rec"><h4><em>Совет</em><b>А</b>Мастер по шагам</h4><div class="s"><div class="t">Подключение · шаг 3 из 6</div><div class="steps"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i></div><b>Доступы</b><div style="margin:6px 0;color:#8b93a0">▶ видео 1:40 · как дать доступ ВК</div><div class="inp">Ключ сообщества</div><div class="btn">Проверить</div></div><p><b>Шаги 4а и 4б: 12 ч.</b> Один шаг на экран, полоска прогресса, под каждым шагом ваше видео и мой текст. Шаги: Компания → Каналы → Доступы → Нейросеть → Правила → Запуск.</p></div>
<div class="v"><h4><b>Б</b>Чек-лист на одной странице</h4><div class="s"><div class="t">Подключение</div><div class="row"><span>Компания</span><span class="ok ap1">✓</span></div><div class="row"><span>Каналы</span><span class="ok ap2">✓</span></div><div class="row"><span>Доступ ВК</span><span class="ok ap3">✓</span></div><div class="row"><span>Доступ Дзен</span><span class="bad">ждём</span></div><div class="row"><span>Доступ сайт</span><span class="bad">ждём</span></div></div><p><b>Те же 12 ч.</b> Всё сразу на одной странице, удобно, когда заказчик возвращается. Новичок теряется, что делать первым.</p></div>
</div>

## Вопрос 3. Как заказчик даёт доступ системе

<div class="vr two">
<div class="v rec"><h4><em>Совет</em><b>А</b>Право аккаунту системы или узкий ключ</h4><div class="s"><div class="t">Доступ · ВКонтакте</div><div>1. Управление → Работа с API → Создать ключ</div><div>2. Права: стена, фотографии</div><div class="inp ap1">••••••••••••a91f</div><div class="btn ap2">Проверить</div><div class="ok ap3" style="margin-top:6px">✓ Ключ от «Звук на Волге», право на стену есть</div></div><p><b>Входит в план.</b> Дзен: заказчик добавляет аккаунт студии редактором канала. Сайт: ключ системы на сервер, только папка блога. Проверка ничего не публикует. Ключ шифруется, отзывается в один клик.</p></div>
<div class="v"><h4><b>Б</b>Логины и пароли в сейф</h4><div class="s"><div class="t">Доступ · ВКонтакте</div><div class="inp">Логин: +7 902 …</div><div class="inp">Пароль: ••••••••</div><div class="bad ap1" style="margin-top:6px">⚠ ВК прислал код в SMS заказчику</div><div class="bad ap2">⚠ Выкладка встала до утра</div></div><p><b>Быстрее на 2–3 ч, но не советую.</b> Ломается на кодах из SMS и двухфакторном входе. Отозвать можно только сменой пароля. Если пароль утечёт, отвечаем мы.</p></div>
</div>

## Вопрос 4. Как система выкладывает статьи на teyes-yar.ru

Сайт собран на Astro и стоит на сервере в cloud.ru. В кабинете cloud.ru нет кнопки «выложить статью»: статья попадает на сайт только через исходники и сборку.

<div class="vr">
<div class="v"><h4><b>А</b>Доступ к репозиторию сайта</h4><div class="s"><div class="t">Если исходники в GitHub/GitLab</div><div class="flow"><span class="ap1">статья</span>→<span class="ap2">коммит в репо</span>→<span class="ap3">сборка у них</span>→<span class="ap4">на сайте</span></div></div><p><b>5 ч.</b> Самый чистый путь, если исходники лежат в репозитории и сборка там уже настроена. Нужно узнать, кто делал сайт.</p></div>
<div class="v rec"><h4><em>Совет, если репозитория нет</em><b>Б</b>Ключ системы на сервер</h4><div class="s"><div class="t">Сервер cloud.ru</div><div class="flow"><span class="ap1">статья</span>→<span class="ap2">сборка в заводе</span>→<span class="ap3">только /blog/</span>→<span class="ap4">на сайте</span></div><div class="ok ap4" style="margin-top:8px">✓ остальной сайт не трогаем</div></div><p><b>5 ч + разовая настройка.</b> Один раз вашим входом в cloud.ru добавляем ключ системы на сервер, право только на папку блога. Дальше пароль от облака не нужен.</p></div>
<div class="v"><h4><b>В</b>Работать из кабинета cloud.ru</h4><div class="s"><div class="t">Кабинет cloud.ru</div><div class="bad ap1">⚠ вход от всего облака</div><div class="bad ap2">⚠ кнопки «статья» нет</div><div class="ap3">→ всё равно придём к Б</div></div><p><b>Не советую.</b> Пароль даёт доступ ко всему облаку, а статью так не выложить.</p></div>
</div>

## Вопрос 5. Сколько входов у заказчика

<div class="vr two">
<div class="v rec"><h4><em>Совет на сейчас</em><b>А</b>Один вход на компанию</h4><div class="s"><div class="t">Кабинет</div><div>zvuk-na-volge · владелец</div></div><p><b>0 ч, так уже работает.</b> Хватает для первого клиента и для прогона по вашим видео.</p></div>
<div class="v"><h4><b>Б</b>Несколько людей с ролями</h4><div class="s"><div class="t">Команда заказчика</div><div class="row"><span>Директор</span><span>всё</span></div><div class="row"><span>Маркетолог</span><span>согласует</span></div><div class="row"><span>Мастер</span><span>фото работ</span></div></div><p><b>+6–8 ч.</b> Пригодится сетям и тем, кто будет продавать систему дальше.</p></div>
</div>

## План: 12 шагов, ~60 ч

| № | Шаг | Часы |
|---|---|---|
| 1 | Приглашения: миграция, токены, лимит по IP и токену, поле согласия с политикой | 8 |
| 2а | API приглашения: владелец и публичное принятие (новый модуль) | 5 |
| 2б | Окно регистрации (web, роут, слово в ZANYATO), кнопка «Пригласить» в пульте | 5 |
| 3а | Каналы и секреты: таблицы, шифр с AAD (новый модуль, миграция) | 8 |
| 3б | Связка новых каналов со старыми вкладками (settings.kanaly) и проверка ссылки канала | 4 |
| 4а | API «Подключение»; «Знакомство» открывается само после принятия приглашения | 5 |
| 4б | Окно «Подключение» в кабинете: шаги, прогресс, места под видео | 7 |
| 5 | Проверка доступа ВК | 4 |
| 6 | Проверка доступа к сайту на Astro | 5 |
| 7 | Дзен: доступ редактора и выкладка браузером студийного аккаунта | 2 |
| 8а | Запуск: все шаги зелёные – событие владельцу, статус «Настройка» | 3 |
| 8б | Пульт: на каком шаге заказчик, в «Клиентах» и «Проектах» | 4 |

Около 60 часов, при часе 1000 ₽ это ~60 000 ₽ нашего времени. План дополнительно проверил агент verify-plan: добавил запуск, связку каналов со старыми вкладками, лимит по IP и разбил большие шаги. Каждый шаг – с тестами, проверкой и отдельным коммитом. WordPress и Тильду подключаем, когда появится такой клиент: 4 и 3 ч.

### Что поменял Codex

- Ключи каналов – не в общих настройках сайта, а отдельной таблицей шифром. Сырой ключ не показывается даже вам.
- Кнопка «Проверить» только читает: пробную публикацию не делает, сайт не пересобирает.
- Канал считается готовым, только если доступ проверен **и** вы сказали «да». Сам заказчик выкладку не включит.
- Приглашение не открывает ваш пульт и гасит старые входы заказчика.

## Нужно от вас

- **Ответ буквами** на 5 вопросов, например «1А 2А 3А 4Б 5А».
- **Кто делал сайт teyes-yar.ru и где его исходники.** От этого зависит выбор в вопросе 4.
- **Доступы, когда придут**, проверю на живых каналах: Дзен на ваш Яндекс ID, ВК вашим аккаунтом, cloud.ru.
- **Пароль cloud.ru я не сохранял.** По варианту 4Б он нужен один раз, чтобы при вас добавить ключ системы. После этого его лучше сменить: он остался в переписке.
- **Видео для заказчиков:** 7 коротких роликов, по одному на шаг: вход по приглашению, знакомство, каналы, доступ ВК, доступ Дзен, доступ к сайту, нейросеть и правила. Текст к каждому напишу я, место под видео будет в мастере.

## Что раскрыть

- Почему пароли хуже ключей – подробно по каждому каналу.
- Как устроена проверка доступов и что она не умеет (Дзен и Тильда – только браузером).
- Полный план с разбором Codex: `docs/plan-onbording.md` в репо завода.
