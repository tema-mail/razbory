/* Экраны: CRM (заявки, мой день, диалоги, клиенты, бот), метрика, магазин, система. */
const chl = { site: "С", tg: "TG", wa: "WA", vk: "VK", mx: "M", call: "☎", av: "A" };

S.zayavki = () => `
<div class="ph"><div><h1>Заявки и сделки</h1><p>Перетаскивайте карточки по этапам. Сумма этапа считается сама.</p></div>
  <div class="act"><div class="seg" id="zv"><button class="on" data-v="b">Доска</button><button data-v="l">Список</button><button data-v="a">Архив · 12</button></div>
  <button class="btn">${ic("upload", "s")}CSV</button><button class="btn p">${ic("plus", "s")}Заявка</button></div></div>
<div class="filters"><input class="inp" placeholder="Имя, телефон, что хочет" style="width:260px"><select class="inp"><option>Все источники</option><option>Сайт</option><option>Мессенджеры</option><option>Звонки</option><option>ИИ-бот</option></select><select class="inp"><option>Все менеджеры</option></select></div>
<div class="board" id="board">${D.stages.map((s, k) => {
  const ls = D.leads.filter((l) => l.st === k), sum = ls.reduce((a, l) => a + l.sum, 0);
  return `<div class="col" data-st="${k}"><h3>${s}<span class="badge">${ls.length}</span></h3><div class="small muted" style="margin:-2px 4px 4px">${rub(sum)}</div>
  ${ls.map((l) => `<article class="lead" draggable="true" data-id="${l.id}"><b>${esc(l.name)}</b><div class="small">${esc(l.what)}</div>
    <div class="meta"><span class="badge"><span class="ch ${l.ch}" style="width:14px;height:14px;font-size:8px">${chl[l.ch]}</span>${l.src}</span>${l.sum ? `<span class="badge acc">${rub(l.sum)}</span>` : ""}<span class="badge">${l.when}</span></div></article>`).join("")}</div>`; }).join("")}
</div>`;
S.zayavki.mount = (v) => {
  let drag = null;
  $$(".lead", v).forEach((c) => {
    c.ondragstart = () => { drag = c; c.classList.add("drag"); };
    c.ondragend = () => { c.classList.remove("drag"); $$(".col", v).forEach((x) => x.classList.remove("over")); };
    c.onclick = () => leadCard(D.leads.find((l) => l.id === +c.dataset.id));
  });
  $$(".col", v).forEach((col) => {
    col.ondragover = (e) => { e.preventDefault(); col.classList.add("over"); };
    col.ondragleave = () => col.classList.remove("over");
    col.ondrop = () => { if (!drag) return; col.appendChild(drag); const l = D.leads.find((x) => x.id === +drag.dataset.id); l.st = +col.dataset.st; App.toast(`${l.name} → ${D.stages[l.st]}`); recount(v); };
  });
  $$("#zv button", v).forEach((b) => b.onclick = () => App.toast(b.dataset.v === "a" ? "Архив: галочки, массовое восстановление и смена статуса" : b.dataset.v === "l" ? "Список: галочки и массовая смена статуса" : "Доска"));
};
function recount(v) { $$(".col", v).forEach((col) => { const ls = D.leads.filter((l) => l.st === +col.dataset.st); col.querySelector("h3 .badge").textContent = ls.length; col.querySelector(".small").textContent = rub(ls.reduce((a, l) => a + l.sum, 0)); }); }

function leadCard(l) {
  App.drawer(`<div class="hd"><div><h2>${esc(l.name)}</h2><div class="small muted">Заявка №${l.id} · ${l.when}</div></div><button class="ibtn" data-close style="margin-left:auto">${ic("x", "s")}</button></div>
  <div class="bd">
    <label class="fld"><span>Этап</span><select class="inp" id="lst">${D.stages.map((s, k) => `<option value="${k}" ${k === l.st ? "selected" : ""}>${s}</option>`).join("")}<option value="arc">Архив</option></select></label>
    <dl class="kv"><dt>Телефон</dt><dd>${l.phone} <a href="#" onclick="App.toast('Звонок через телефонию');return false">позвонить</a></dd>
      <dt>Что хочет</dt><dd>${esc(l.what)}</dd><dt>Сумма</dt><dd>${rub(l.sum)}</dd>
      <dt>Канал</dt><dd><span class="badge"><span class="ch ${l.ch}" style="width:14px;height:14px;font-size:8px">${chl[l.ch]}</span>${l.src}</span></dd>
      <dt>Вход</dt><dd>Страница ${l.page}<div class="small muted">utm_source=yandex · utm_campaign=imperial_guest · первый визит 3 дня назад</div></dd>
      <dt>Менеджер</dt><dd>Анастасия</dd></dl>
    <label class="fld"><span>Комментарий</span><textarea class="inp" rows="3" placeholder="Что обсудили, когда перезвонить"></textarea></label>
    <h3 style="font-size:13px">История</h3>
    <ul class="hist"><li>Заявка с формы «Гостевой визит» · ${l.when}</li><li>Бот в Telegram ответил на вопрос о расписании</li><li>Оповещение ушло владельцу в Telegram</li></ul>
  </div>
  <div class="ft"><button class="btn p" data-close onclick="App.toast('Сохранено')">Сохранить</button><button class="btn" onclick="App.toast('Задача «Перезвонить» на завтра 10:00')">${ic("check", "s")}Задача</button>
    <button class="btn d" id="ldel" style="margin-left:auto">${ic("trash", "s")}Удалить</button></div>`);
  $("#ldel").onclick = () => App.askDelete("заявку", () => { App.drawer(false); App.toast("Заявка в архиве – вернуть можно из вкладки «Архив»"); }, () => { App.drawer(false); App.toast("Заявка удалена"); });
}

/* SEO-аналитика и Позиции – открыты по слову Артёма 21.12 (эталон EV: seo_map.py, positions.py) */
S.seo = () => `
<div class="ph"><div><h1>SEO-аналитика</h1><p>Что ищут, по каким фразам вас находят и какие страницы за это отвечают. Яндекс Вебмастер и Search Console по API.</p></div>
  <div class="act"><div class="seg"><button>Неделя</button><button class="on">28 дней</button><button>Квартал</button></div><button class="btn" onclick="App.toast('Обновляю Вебмастер и Search Console…')">${ic("history", "s")}Обновить</button></div></div>
<div class="kpis" style="margin-bottom:16px">
  <div class="kpi"><div class="l">Показы в поиске</div><div class="v">214 600</div><div class="d up">+8%</div></div>
  <div class="kpi"><div class="l">Клики из поиска</div><div class="v">9 870</div><div class="d up">+6%</div></div>
  <div class="kpi"><div class="l">Небрендовый спрос</div><div class="v">23%</div><div class="d up">+4 п.</div></div>
  <div class="kpi"><div class="l">Страниц в индексе</div><div class="v">39 из 41</div><div class="d muted">2 – на переобходе</div></div>
</div>
<div class="tabs"><button class="on">Фразы</button><button>Страницы</button><button>Брендовый и небрендовый</button><button>Индекс</button></div>
<section class="panel"><table class="tbl"><thead><tr><th>Фраза</th><th class="hide-m">Страница</th><th class="num">Показы</th><th class="num">Клики</th><th class="num hide-m">CTR</th><th class="num">Позиция</th><th>Источник</th></tr></thead><tbody>
${[["фитнес клуб краснодар", "/krasnodar/", 18400, 610, 6.2, "measured"], ["фитнес с бассейном краснодар", "/imperial/", 9200, 720, 3.1, "measured"], ["абонемент в фитнес краснодар цена", "/imperial/cards/", 6100, 190, 8.4, "measured"], ["детский бассейн краснодар", "/kids/", 4800, 95, 11.7, "measured"], ["тренажерный зал абрикосово", "/abricosovo/", 2300, 260, 2.4, "measured"], ["групповые программы фитнес", "/imperial/group/", 1900, 21, 14.2, "measured"], ["персональный тренер краснодар", "/personal/", 3100, 0, 0, "unavailable"], ["сауна при фитнес клубе", "–", 0, 0, 0, "not_collected"]].map(([q, u, sh, cl, pos, st]) => `<tr><td><b>${q}</b></td><td class="hide-m small muted">${u}</td><td class="num">${sh ? sh.toLocaleString("ru-RU") : "–"}</td><td class="num">${st === "measured" ? cl.toLocaleString("ru-RU") : "–"}</td><td class="num hide-m">${st === "measured" && sh ? ((cl / sh) * 100).toFixed(1).replace(".", ",") + "%" : "–"}</td><td class="num">${pos ? pos.toFixed(1).replace(".", ",") : "–"}</td><td>${st === "measured" ? `<span class="badge ok">замерено</span>` : st === "unavailable" ? `<span class="badge warn">нет доступа: Search Console</span>` : `<span class="badge">не собрано</span>`}</td></tr>`).join("")}
</tbody></table></section>
<p class="small muted" style="margin-top:10px">Нет данных – так и пишем: «нет доступа» с причиной или «не собрано», не ноль.</p>`;

S.pozicii = () => {
  const d = ["01 сен", "01 окт", "01 ноя", "01 дек", "15 дек"];
  const rows = [["фитнес клуб краснодар", [14, 11, 9, 7, 6]], ["фитнес с бассейном краснодар", [6, 5, 4, 3, 3]], ["абонемент в фитнес краснодар", [22, 18, 12, 9, 8]], ["детский бассейн краснодар", [0, 28, 19, 13, 12]], ["тренажерный зал абрикосово", [3, 3, 2, 2, 2]], ["групповые программы фитнес", [9, 8, 10, 13, 14]], ["персональный тренер краснодар", [0, 0, 0, 27, 21]]];
  const cell = (n, prev) => { if (!n) return `<td class="num muted">>30</td>`; const c = n <= 3 ? "ok" : n <= 10 ? "acc" : "warn"; const ar = prev && n < prev ? ` <span class="up small">▲${prev - n}</span>` : prev && n > prev ? ` <span class="dn small">▼${n - prev}</span>` : ""; return `<td class="num"><span class="badge ${c}">${n}</span>${ar}</td>`; };
  return `
<div class="ph"><div><h1>Позиции</h1><p>Яндекс и Google по Краснодару, до топ-30. Бесплатный съём – раз в месяц сам, срочный – по кнопке.</p></div>
  <div class="act"><button class="btn p" id="snyat">${ic("target", "s")}Снять сейчас</button></div></div>
<div class="kpis" style="margin-bottom:16px">
  <div class="kpi"><div class="l">Видимость в Яндексе</div><div class="v">41%</div><div class="d up">+9 п. за 3 мес</div></div>
  <div class="kpi"><div class="l">В топ-3</div><div class="v">3 из 7</div></div>
  <div class="kpi"><div class="l">В топ-10</div><div class="v">5 из 7</div><div class="d up">+2</div></div>
  <div class="kpi"><div class="l">Просели</div><div class="v">1</div><div class="d dn">«групповые программы»</div></div>
</div>
<div class="tabs"><button class="on">Яндекс</button><button>Google</button><button>Нейросети</button><button>Алиса</button></div>
<section class="panel" style="overflow-x:auto"><table class="tbl"><thead><tr><th>Запрос</th>${d.map((x) => `<th class="num">${x}</th>`).join("")}</tr></thead><tbody>
${rows.map(([q, v]) => `<tr><td><b>${q}</b></td>${v.map((n, k) => cell(n, v[k - 1])).join("")}</tr>`).join("")}
</tbody></table></section>
<p class="small muted" style="margin-top:10px">«Нейросети» (Алиса, ChatGPT, Perplexity) снимаем раз в месяц и только с разрешения: это платно.</p>`;
};
S.pozicii.mount = (v) => {
  $("#snyat", v).onclick = () => App.dialog(`<div class="bd"><h2>Снять позиции сейчас?</h2><p class="muted">Это платный съём через XMLRiver: 7 запросов × 2 поисковика ≈ 3 ₽. Бесплатный съём и так пройдёт 1 января.</p></div>
    <div class="ft"><button class="btn p" value="ok">Снять за ≈ 3 ₽</button><button class="btn g" value="x">Отмена</button></div>`, (dlg) => {
    dlg.onclose = () => { if (dlg.returnValue === "ok") App.toast("Съём идёт: 0 из 14… обычно 1–2 минуты"); dlg.onclose = null; };
  });
};

S.dialogi = () => `
<div class="inbox" id="ib">
  <div class="ib-list"><div class="f"><div class="seg"><button class="on">Все</button><button>Без ответа · 4</button><button>Бот</button></div></div>
    ${D.convs.map((c) => `<div class="conv ${c.id === 1 ? "on" : ""}" data-c="${c.id}"><span class="ch ${c.ch}">${chl[c.ch]}</span><div style="min-width:0;flex:1"><div class="who">${esc(c.who)}${c.un ? `<span class="dotc" style="color:var(--pri-l)"></span>` : ""}${c.bot ? `<span class="badge acc" style="height:18px;font-size:11px">бот</span>` : ""}<time>${c.t}</time></div><div class="last">${esc(c.last)}</div></div></div>`).join("")}
  </div>
  <div class="thread"><div class="ed-bar" style="background:var(--sf)"><button class="ibtn mob-only" id="back" aria-label="Назад">${ic("right", "s")}</button><b>Ольга С.</b><span class="badge">Telegram</span><span class="badge acc">ведёт бот</span><button class="btn sm" style="margin-left:auto" onclick="App.toast('Диалог ваш, бот замолчал')">Забрать у бота</button></div>
    <div class="msgs">
      <span class="sys">Сегодня</span>
      <div class="msg">Здравствуйте! А детский бассейн по субботам работает?<small>10:58</small></div>
      <div class="msg bot">Здравствуйте, Ольга! Да, в «Абрикосово» детские группы по субботам в 10:00 и 11:00, с 3 лет. Записать ребёнка на пробное занятие?<small>ИИ-бот · по расписанию с сайта · 10:58</small></div>
      <div class="msg">Да, на 11:00. Сколько стоит?<small>11:01</small></div>
      <div class="msg bot">Пробное – бесплатно, абонемент на 8 занятий – 6 400 ₽. Передаю менеджеру, чтобы подтвердить время.<small>ИИ-бот · цена из каталога · 11:02</small></div>
      <span class="sys">Бот передал диалог менеджеру · создана заявка №103</span>
    </div>
    <div class="compose"><textarea class="inp" rows="2" placeholder="Ответить в Telegram…"></textarea><button class="btn p" onclick="App.toast('Отправлено в Telegram')">${ic("send", "s")}</button></div></div>
  <aside class="ib-side"><h3 style="font-size:13px;margin-top:0">Клиент</h3><dl class="kv" style="grid-template-columns:90px 1fr"><dt>Имя</dt><dd>Ольга С.</dd><dt>Телефон</dt><dd>+7 988 •••-••-77</dd><dt>Ребёнок</dt><dd>4 года</dd><dt>Клуб</dt><dd>Абрикосово</dd></dl>
    <h3 style="font-size:13px">Сделки</h3><p><a href="#/zayavki">№103 · Новая · детский бассейн</a></p>
    <h3 style="font-size:13px">Быстрые ответы</h3><div style="display:flex;flex-wrap:wrap;gap:6px"><button class="btn sm">Адрес клуба</button><button class="btn sm">Расписание</button><button class="btn sm">Цены</button></div></aside>
</div>`;
S.dialogi.flush = true;
S.dialogi.mount = (v) => { $$(".conv", v).forEach((c) => c.onclick = () => { $$(".conv", v).forEach((x) => x.classList.toggle("on", x === c)); $("#ib").classList.add("th"); }); $("#back").onclick = () => $("#ib").classList.remove("th"); };

S.kontakty = () => `
<div class="ph"><div><h1>Клиенты</h1><p>Одна карточка на человека: заявки, покупки, диалоги из всех каналов.</p></div><div class="act"><button class="btn">${ic("upload", "s")}Импорт</button><button class="btn p">${ic("plus", "s")}Клиент</button></div></div>
<section class="panel"><table class="tbl"><thead><tr><th>Клиент</th><th class="hide-m">Каналы</th><th class="num">Покупки</th><th class="hide-m">Группа</th><th>Последний контакт</th></tr></thead><tbody>
${[["Мария", "site tg", 21900, "Абонемент активен", "сегодня"], ["Кирилл · ООО «Вектор»", "call", 0, "Корпоратив", "вчера"], ["Анна Р.", "wa site", 62900, "Постоянный", "14 дек"], ["Игорь", "site", 38900, "Абонемент активен", "13 дек"], ["Ольга С.", "tg", 0, "Новый", "сегодня"]].map(([n, c, s, g, t]) => `<tr><td><b>${n}</b></td><td class="hide-m">${c.split(" ").map((x) => `<span class="ch ${x}" style="display:inline-grid;margin-right:4px">${chl[x]}</span>`).join("")}</td><td class="num">${rub(s)}</td><td class="hide-m"><span class="badge">${g}</span></td><td class="small">${t}</td></tr>`).join("")}
</tbody></table></section>`;

S.bot = () => `
<div class="ph"><div><h1>ИИ-бот</h1><p>Отвечает на сайте и в мессенджерах по вашим страницам и ценам. Не знает – передаёт человеку.</p></div>
  <div class="act"><span class="badge ok"><span class="dotc"></span>Работает</span><button class="btn">Проверить на вопросе</button></div></div>
<div class="kpis" style="margin-bottom:18px"><div class="kpi"><div class="l">Диалогов за 7 дней</div><div class="v">184</div></div><div class="kpi"><div class="l">Решил сам</div><div class="v">71%</div></div><div class="kpi"><div class="l">Передал менеджеру</div><div class="v">53</div></div><div class="kpi"><div class="l">Заявок от бота</div><div class="v">17</div></div></div>
<div class="grid g2">
  <section class="panel"><div class="hd"><h2>Что знает бот</h2><span class="r"><button class="btn sm">${ic("plus", "s")}Источник</button></span></div><table class="tbl"><tbody>
    ${[["Страницы сайта", "41 страница, обновляется при публикации", "ok"], ["Цены и абонементы", "Из «Товаров» – только проверенные цены", "ok"], ["Расписание", "Google-таблица клуба, раз в час", "ok"], ["Вопросы и ответы", "32 ответа, написаны менеджерами", "ok"], ["Чего говорить нельзя", "Красный список: скидки без акции, медицина", "warn"]].map(([t, d, s]) => `<tr><td><b>${t}</b><div class="small muted">${d}</div></td><td><span class="badge ${s}">${s === "ok" ? "подключено" : "проверить"}</span></td></tr>`).join("")}
  </tbody></table></section>
  <section class="panel"><div class="hd"><h2>Правила</h2></div><div class="bd">
    <label class="fld"><span>Где работает</span><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge acc">Чат на сайте</span><span class="badge acc">Telegram</span><span class="badge acc">WhatsApp</span><span class="badge">ВК</span><span class="badge">Max</span></div></label>
    <label class="fld"><span>Передать человеку, когда</span><textarea class="inp" rows="3">просят скидку или договор; жалоба; вопрос о здоровье; клиент дважды не понял ответ</textarea></label>
    <label class="fld"><span>Часы, когда отвечает только бот</span><input class="inp" value="21:00–09:00 и выходные"></label>
    <label class="fld"><span>Нейросеть</span><select class="inp"><option>Подписка заказчика</option><option>Ключ API заказчика (OpenRouter)</option></select><small>Сломалась нейросеть – бот говорит «передаю менеджеру», заявка всё равно создаётся</small></label>
  </div></section>
</div>`;

S.metrikaBody = () => `
<div class="kpis" style="margin-bottom:16px"><div class="kpi"><div class="l">Визиты</div><div class="v">38 210</div><div class="d dn">−3% к прошлому месяцу</div></div><div class="kpi"><div class="l">Целевые действия</div><div class="v">412</div><div class="d up">+11%</div></div><div class="kpi"><div class="l">Заявки (живые, из базы)</div><div class="v">198</div><div class="d up">+14%</div></div><div class="kpi"><div class="l">Из поиска</div><div class="v">9 870</div><div class="d up">+6%</div></div></div>
<div class="grid g2">
  <section class="panel"><div class="hd"><h2>Каналы и заявки</h2></div><div class="bd">
    ${[["Реклама Яндекса", 70, 18400, 96], ["Поиск Яндекса", 34, 7210, 41], ["Поиск Google", 14, 2660, 19], ["Прямые заходы", 22, 5120, 22], ["Карты", 9, 2110, 13], ["Мессенджеры и бот", 6, 1210, 7]].map(([n, w, vis, l]) => `<div class="hbar"><span>${n}</span><span class="tr"><i style="width:${w}%"></i></span><b class="num">${vis.toLocaleString("ru-RU")}</b><span class="muted num">${l} заяв.</span></div>`).join("")}
  </div></section>
  <section class="panel"><div class="hd"><h2>Визиты по неделям</h2></div><div class="bd">${bars([7.8, 8.4, 9.1, 8.6, 9.4, 8.9, 9.6, 9.2, 8.8, 9.9, 9.3, 8.9], ["нед 40", "", "", "", "44", "", "", "", "48", "", "", "50"])}</div></section>
</div>
<section class="panel" style="margin-top:16px"><div class="hd"><h2>Страницы входа</h2></div><table class="tbl"><thead><tr><th>Страница</th><th class="num">Визиты</th><th class="num">Заявки</th><th class="num hide-m">Отказы</th></tr></thead><tbody>
${[["/", 12400, 61, "18%"], ["/imperial/", 7120, 38, "21%"], ["/abricosovo/", 5230, 22, "24%"], ["/blog/kak-vybrat-klub/", 3410, 4, "41%"]].map(([u, a, b, c]) => `<tr><td>${u}</td><td class="num">${a.toLocaleString("ru-RU")}</td><td class="num">${b}</td><td class="num hide-m">${c}</td></tr>`).join("")}
</tbody></table></section>`;
S.metrika = () => `
<div class="ph"><div><h1>Метрика и каналы</h1><p>Сервер собирает раз в сутки сам. Заявки – живые, из базы кабинета.</p></div>
  <div class="act"><div class="seg"><button>Неделя</button><button class="on">Месяц</button><button>Квартал</button><button>Год</button></div><button class="btn" onclick="App.toast('Обновляю: Метрика, Вебмастер… 20–40 секунд')">${ic("history", "s")}Обновить</button></div></div>
<div class="tabs"><button class="on">Показатели</button><button>Сравнение</button><button>Товарный спрос</button><button>Поведение</button></div>${S.metrikaBody()}`;

S.zakazy = () => `
<div class="ph"><div><h1>Заказы</h1><p>Как в Тильде: оплата, статус, история. Оплаченные – в «Продажах» и цифрах.</p></div><div class="act"><button class="btn">${ic("upload", "s")}CSV</button></div></div>
<div class="tabs"><button class="on">Все</button><button>Новые · 2</button><button>Ждут оплаты · 1</button><button>Выполнены</button><button>Архив</button></div>
<section class="panel"><table class="tbl"><thead><tr><th>№</th><th>Покупатель</th><th class="hide-m">Состав</th><th class="num">Сумма</th><th>Оплата</th><th>Статус</th><th class="hide-m">Когда</th></tr></thead><tbody>
${D.orders.map((o) => `<tr><td><b>${o.n}</b></td><td>${o.who}</td><td class="hide-m">${o.what}</td><td class="num">${rub(o.sum)}</td><td><span class="badge ${o.pay === "Ждёт оплаты" ? "warn" : "ok"}">${o.pay}</span></td><td><span class="badge ${o.st === "Новый" ? "acc" : ""}">${o.st}</span></td><td class="hide-m small muted">${o.when}</td></tr>`).join("")}
</tbody></table></section>`;

S.tovary = () => `
<div class="ph"><div><h1>Товары и каталоги</h1><p>Товар может стоять в нескольких каталогах. Порядок – перетаскиванием, цены – прямо в таблице.</p></div>
  <div class="act"><button class="btn">${ic("upload", "s")}Импорт CSV</button><button class="btn">${ic("plus", "s")}Каталог</button><button class="btn p">${ic("plus", "s")}Товар</button></div></div>
<div class="filters"><input class="inp" placeholder="Название или артикул" style="width:240px"><select class="inp"><option>Все каталоги</option></select><select class="inp"><option>На сайте и скрытые</option></select></div>
<section class="panel"><table class="tbl"><thead><tr><th style="width:28px"><input type="checkbox" class="chk"></th><th>Товар</th><th class="hide-m">Артикул</th><th class="num">Цена</th><th class="num hide-m">Остаток</th><th>На сайте</th></tr></thead>
${D.products.map((g) => `<tbody><tr class="grp-row"><td colspan="6">${ic("chev", "s chev")} ${g.g} <span class="muted">· ${g.rows.length}</span></td></tr>
${g.rows.map((p) => `<tr><td><input type="checkbox" class="chk"></td><td><div style="display:flex;gap:10px;align-items:center"><span class="thumb">${ic("img", "s")}</span><b>${p.t}</b></div></td><td class="hide-m small muted">${p.sku}</td>
<td class="num">${rub(p.price)}${p.old ? `<div class="small muted"><s>${rub(p.old)}</s> <span class="badge err">−${Math.round((1 - p.price / p.old) * 100)}%</span></div>` : ""}</td><td class="num hide-m">${p.stock}</td><td><button class="tog ${p.on ? "on" : ""}" aria-label="На сайте" onclick="this.classList.toggle('on');App.toast(this.classList.contains('on')?'Товар показан на сайте':'Товар скрыт с сайта')"></button></td></tr>`).join("")}</tbody>`).join("")}
</table></section>`;

S.promo = () => `
<div class="ph"><div><h1>Промокоды и бонусы</h1><p>Каждая программа – отдельный модуль: включается, только если нужна.</p></div><div class="act"><button class="btn p">${ic("plus", "s")}Промокод</button></div></div>
<div class="intg">${[["Промокоды", "НОВЫЙ2027 – −10% на первый абонемент · 23 применения", true], ["Бонусные баллы", "5% баллами с покупки, оплата баллами до 30%", true], ["Статусы клиентов", "Серебро / Золото по сумме покупок за год", false], ["Реферальная программа", "Приведи друга – оба получают месяц", false], ["Подарочные сертификаты", "Номиналы 3 000 / 5 000 / 10 000 ₽", true]].map(([t, d, on]) => `
<div class="ic-card"><div class="h"><b>${t}</b><button class="tog ${on ? "on" : ""}" style="margin-left:auto" onclick="this.classList.toggle('on')" aria-label="Включить"></button></div><p>${d}</p></div>`).join("")}</div>`;

S.integracii = () => `
<div class="ph"><div><h1>Интеграции и API</h1><p>Подключения работают на сервере, ключи хранятся там же и в браузер не попадают.</p></div><div class="act"><button class="btn">${ic("plug", "s")}Ключи API и вебхуки</button></div></div>
${D.integrations.map((g) => `<h2 style="margin-top:22px">${g.g}</h2><div class="intg">${g.items.map((x) => `
<div class="ic-card"><div class="h"><span class="lg" style="background:${x.c};color:${x.c === "#ffdd2d" ? "#222" : "#fff"}">${x.n.slice(0, 2)}</span><b>${x.n}</b></div><p>${x.d}</p>
<div class="f">${x.s === "ok" ? `<span class="badge ok"><span class="dotc"></span>Подключено</span>` : x.s === "warn" ? `<span class="badge warn">Нужно действие</span>` : `<span class="badge">Не подключено</span>`}
<button class="btn sm" onclick="App.toast('${x.s === "off" ? "Мастер подключения: ключ → проверка запросом → готово" : "Настройки подключения"}')">${x.s === "off" ? "Подключить" : "Настроить"}</button></div></div>`).join("")}</div>`).join("")}`;

S.polzovateli = () => `
<div class="ph"><div><h1>Сотрудники и доступы</h1><p>Каждому – своя роль. Код в Telegram при входе – по желанию.</p></div><div class="act"><button class="btn p">${ic("plus", "s")}Пригласить</button></div></div>
<section class="panel"><table class="tbl"><thead><tr><th>Сотрудник</th><th>Роль</th><th class="hide-m">Что видит</th><th class="hide-m">Вход</th></tr></thead><tbody>
${[["Владелец клуба", "Владелец", "Всё, включая деньги и удаление", "сегодня"], ["Анастасия", "Менеджер", "Заявки, диалоги, клиенты, заказы", "сегодня"], ["Илья", "Контент", "Страницы, блог, медиа – без цифр продаж", "вчера"], ["Студия Дефорд", "Студия", "Всё, техника и SEO", "сегодня"]].map(([n, r, w, t]) => `<tr><td><b>${n}</b></td><td><span class="badge acc">${r}</span></td><td class="hide-m small">${w}</td><td class="hide-m small muted">${t}</td></tr>`).join("")}
</tbody></table></section>
<div class="lockline" style="margin-top:14px">${ic("shield", "s")}<span>Журнал входов и действий ведётся по каждому сотруднику. Пароль – от 6 знаков, «Запомнить меня» на 30 дней.</span></div>`;

S.nastroiki = () => `
<div class="ph"><div><h1>Настройки сайта</h1></div><div class="act"><button class="btn p" onclick="App.toast('Сохранено')">Сохранить</button></div></div>
<div class="tabs"><button class="on">Основное</button><button>SEO и редиректы</button><button>Код в head</button><button>Cookie и согласия</button><button>Домены и SSL</button></div>
<div class="grid g2"><section class="panel"><div class="bd">
  <label class="fld"><span>Название сайта</span><input class="inp" value="Фитнес-клубы «Баланс»"></label>
  <label class="fld"><span>Телефон в шапке</span><input class="inp" value="+7 (861) 205-27-27"></label>
  <label class="fld"><span>Заявки в Telegram</span><input class="inp" value="Чат «Баланс – заявки»"><small>Проверено живой заявкой 12 дек</small></label>
  <label class="fld"><span>Индексация</span><select class="inp"><option>Бой – открыт поисковикам</option><option>Тест – закрыт (noindex)</option></select></label></div></section>
<section class="panel"><div class="hd"><h2>Редиректы 301</h2><span class="r"><button class="btn sm">${ic("plus", "s")}Добавить</button></span></div><table class="tbl"><tbody>
${[["/borodinskaya/", "/imperial/"], ["/cards/", "/imperial/cards/"], ["/spa/", "/imperial/spa/"]].map(([a, b]) => `<tr><td class="small">${a}</td><td>${ic("right", "s")}</td><td class="small">${b}</td><td><span class="badge ok">301</span></td></tr>`).join("")}
</tbody></table></section></div>`;

S.istoriya = () => `
<div class="ph"><div><h1>История и копии</h1><p>Любую правку можно откатить. Копия сайта и базы – каждую ночь в российское облако.</p></div><div class="act"><button class="btn" onclick="App.toast('Копия создаётся…')">${ic("archive", "s")}Копия сейчас</button></div></div>
<section class="panel"><table class="tbl"><thead><tr><th>Что</th><th>Кто</th><th>Когда</th><th></th></tr></thead><tbody>
${[["Цена на /imperial/: 36 900 → 38 900 ₽", "Анастасия", "сегодня 14:20"], ["Статья «Как выбрать клуб» опубликована", "Завод", "09 дек"], ["/admiral/: заменено фото первого экрана", "Илья", "08 дек"], ["Откат /admiral/ к версии 12", "Артём", "08 дек"], ["Ночная копия: сайт 214 МБ, база 38 МБ", "Сервер", "сегодня 03:00"]].map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td class="small muted">${c}</td><td><button class="btn sm" onclick="App.toast('Возвращено к этой версии')">${ic("undo", "s")}Вернуть</button></td></tr>`).join("")}
</tbody></table></section>`;
