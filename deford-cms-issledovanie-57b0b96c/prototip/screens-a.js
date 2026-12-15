/* Экраны: вход, сводка, обращения, страницы, редактор, блог и завод, медиа, формы, замок. */
const S = App.screens;

S.login = () => `
<div class="login">
  <div class="art">
    <a class="brand" style="color:#e6f5f2;padding:0"><span class="logo" style="background:#8fe3d6;color:#062a28">${ic("spark", "s")}</span><b>Дефорд CMS</b></a>
    <div><h1>Сайт, заявки и клиенты – в одном окне</h1><p>Правьте тексты и цены, отвечайте в мессенджерах и смотрите, сколько принёс сайт. Дизайн держим мы – сломать нельзя.</p></div>
    <div class="mock" aria-hidden="true"><div class="g"></div><div></div><div style="width:70%"></div><div></div><div class="g" style="width:25%"></div></div>
    <small style="color:#6fa79e">Вход для владельца сайта и сотрудников</small>
  </div>
  <form id="lf" autocomplete="on">
    <h2>Вход в кабинет</h2><p class="muted" style="margin:0 0 20px">balance-fit.ru</p>
    <label class="fld"><span>Почта или логин</span><input class="inp" name="u" autocomplete="username" value="owner@balance-fit.ru"></label>
    <label class="fld"><span>Пароль</span><input class="inp" type="password" name="p" autocomplete="current-password" value="демо-пароль"></label>
    <label class="keep"><input type="checkbox" class="chk" id="keep" checked> Запомнить меня</label>
    <button class="btn p" style="justify-content:center;height:42px">Войти</button>
    <p class="small muted" style="margin-top:14px">Прототип: подойдёт любой пароль. Код подтверждения в Telegram – по желанию владельца.</p>
  </form>
</div>`;
S.login.mount = () => {
  $("#lf").onsubmit = (e) => {
    e.preventDefault();
    ($("#keep").checked ? localStorage : sessionStorage).setItem("cms-auth", "1");
    App.state.authed = true; $("#root").innerHTML = ""; location.hash = "#/svodka"; App.route();
  };
};

S.svodka = () => {
  const h = new Date().getHours(), hi = h < 12 ? "Доброе утро" : h < 18 ? "Добрый день" : "Добрый вечер";
  return `
<div class="hello"><h1>${hi}, Артём</h1><p>Что важно на ${App.site.host} прямо сейчас.</p></div>
<div class="quick">
  <a class="btn p" href="#/redaktor">${ic("plus", "s")}Страница</a>
  <a class="btn" href="#/blog">${ic("pen", "s")}Статья</a>
  <a class="btn" href="#/tovary">${ic("box", "s")}Товар</a>
  <a class="btn" href="#/promo">${ic("tag", "s")}Промокод</a>
  <a class="btn" href="#/redaktor">${ic("edit", "s")}Поправить текст на сайте</a>
</div>
<div class="grid g-main">
  <div class="grid">
    <section class="panel"><div class="hd"><h2>Требует внимания</h2><span class="r"><span class="badge err">5</span></span></div>
      <ul class="att">
        <li><span class="ic err">${ic("inbox", "s")}</span><div><b>3 новые заявки без ответа</b><span class="muted small">Самая старая – 1 ч, Ольга С. из Telegram</span></div><a class="btn sm go" href="#/zayavki">Разобрать</a></li>
        <li><span class="ic warn">${ic("chat", "s")}</span><div><b>Пропущенный звонок 08:47</b><span class="muted small">Номер есть в базе: Наталья В., заморозка абонемента</span></div><a class="btn sm go" href="#/dialogi">Перезвонить</a></li>
        <li><span class="ic acc">${ic("factory", "s")}</span><div><b>3 статьи ждут вашего «да»</b><span class="muted small">Завод подготовил на 17–19 декабря, факты проверены</span></div><a class="btn sm go" href="#/blog">Посмотреть</a></li>
        <li><span class="ic info">${ic("cart", "s")}</span><div><b>Заказ №1047 ждёт оплаты 2 ч</b><span class="muted small">Павел, сертификаты ×2 на 10 000 ₽</span></div><a class="btn sm go" href="#/zakazy">Открыть</a></li>
        <li><span class="ic warn">${ic("search", "s")}</span><div><b>«Групповые программы» выпала из топ-10</b><span class="muted small">Сторож страниц предлагает обновить текст</span></div><a class="btn sm go" href="#/blog">План правки</a></li>
      </ul>
    </section>
    <div class="kpis">
      <div class="kpi"><div class="l">Заявки за 7 дней</div><div class="v">46</div><div class="d up">+18% к прошлой</div></div>
      <div class="kpi"><div class="l">Продажи за 7 дней</div><div class="v">312 400 ₽</div><div class="d up">+9%</div></div>
      <div class="kpi"><div class="l">Посетители</div><div class="v">8 930</div><div class="d dn">−4%</div></div>
      <div class="kpi"><div class="l">Конверсия в заявку</div><div class="v">0,52%</div><div class="d up">+0,1 п.</div></div>
    </div>
    <section class="panel"><div class="hd"><h2>Заявки по дням</h2><span class="r"><a class="btn sm g" href="#/metrika">Вся метрика</a></span></div>
      <div class="bd">${bars([4, 6, 5, 9, 7, 3, 2, 5, 8, 6, 10, 7, 4, 9], ["2", "", "4", "", "6", "", "8", "", "10", "", "12", "", "14", ""])}</div></section>
  </div>
  <div class="grid" style="align-content:start">
    <section class="panel"><div class="hd"><h2>Содержимое сайта</h2></div><div class="bd">
      <div class="health">
        <div>${ic("file", "s")} 41 страница</div><div>${ic("pen", "s")} 28 статей</div>
        <div>${ic("box", "s")} 6 товаров</div><div>${ic("img", "s")} 312 файлов</div>
      </div></div></section>
    <section class="panel"><div class="hd"><h2>Здоровье сайта</h2><span class="r"><span class="badge ok">всё в порядке</span></span></div><div class="bd">
      <div class="health">
        <div><span class="dotc up"></span>SSL до 12 мар</div><div><span class="dotc up"></span>Копия: сегодня 03:00</div>
        <div><span class="dotc up"></span>Формы → бот</div><div><span class="dotc up"></span>Скорость 94</div>
        <div><span class="dotc up"></span>В индексе 39 из 41</div><div><span class="dotc" style="color:var(--warn)"></span>Google: нет доступа</div>
      </div></div></section>
    <section class="panel"><div class="hd"><h2>Последние действия</h2><span class="r"><a class="btn sm g" href="#/istoriya">Вся история</a></span></div><div class="bd" style="padding-top:6px">
      <ul class="feed">
        <li>${ic("edit", "s")}<span><b>Менеджер</b> поменял цену на /imperial/</span><time>14:20</time></li>
        <li>${ic("bot", "s")}<span><b>ИИ-бот</b> записал гостя на среду</span><time>10:15</time></li>
        <li>${ic("factory", "s")}<span><b>Завод</b> выложил статью «Как выбрать клуб»</span><time>09 дек</time></li>
        <li>${ic("history", "s")}<span><b>Артём</b> откатил «Адмирал» к версии 12</span><time>08 дек</time></li>
      </ul></div></section>
  </div>
</div>`;
};

function bars(v, x) {
  const m = Math.max(...v);
  return `<div class="bars">${v.map((n, k) => `<div class="${k === v.length - 1 ? "hi" : ""}" style="height:${(n / m) * 100}%" title="${n}"></div>`).join("")}</div>
  <div class="bars-x">${x.map((s) => `<span>${s}</span>`).join("")}</div>`;
}

S.vhodyashchie = () => `
<div class="ph"><div><h1>Все обращения</h1><p>Формы, квизы, мессенджеры, звонки и бот – одной лентой. Ничего не теряется.</p></div>
  <div class="act"><div class="seg"><button class="on">Все</button><button>Без ответа</button><button>Мои</button></div></div></div>
<section class="panel"><table class="tbl"><thead><tr><th></th><th>Кто</th><th>Что хочет</th><th class="hide-m">Откуда</th><th class="hide-m">Страница</th><th>Когда</th><th></th></tr></thead><tbody>
${D.leads.concat().sort((a, b) => a.st - b.st).map((l) => `<tr>
  <td><span class="ch ${l.ch}">${l.ch === "site" ? "С" : l.ch === "tg" ? "TG" : l.ch === "wa" ? "WA" : "☎"}</span></td>
  <td><a class="rowlink" href="#/zayavki" data-lead="${l.id}">${esc(l.name)}</a><div class="small muted">${l.phone}</div></td>
  <td>${esc(l.what)}</td><td class="hide-m">${l.src}</td><td class="hide-m small muted">${l.page}</td><td class="small">${l.when}</td>
  <td><span class="badge ${l.st === 0 ? "err" : l.st === 3 ? "ok" : "acc"}">${D.stages[l.st]}</span></td></tr>`).join("")}
</tbody></table></section>`;

S.stranicy = () => `
<div class="ph"><div><h1>Страницы</h1><p>По разделам сайта. Нажмите на страницу – цифры, SEO-поля и правка.</p></div>
  <div class="act"><input class="inp" placeholder="Найти страницу" style="width:220px"><a class="btn p" href="#/redaktor">${ic("plus", "s")}Новая страница</a></div></div>
<section class="panel"><table class="tbl"><thead><tr><th>Страница</th><th>Статус</th><th class="num hide-m">Заходы, 28 дн</th><th class="num">Заявки</th><th class="num hide-m">Конверсия</th><th class="hide-m">Обновлена</th></tr></thead>
${D.pages.map((g, gi) => `<tbody data-g="${gi}"><tr class="grp-row" data-gr="${gi}"><td colspan="6">${ic("chev", "s chev")} ${g.g} <span class="muted">· ${g.rows.length}</span></td></tr>
${g.rows.map((p) => `<tr class="pr"><td><a class="rowlink" href="#" data-page="${esc(p.url)}">${esc(p.t)}</a><div class="small muted">${p.url}</div></td>
<td>${p.st === "ok" ? `<span class="badge ok">На сайте</span>` : p.st === "draft" ? `<span class="badge warn">Черновик правок</span>` : `<span class="badge info">Запланирована</span>`}</td>
<td class="num hide-m">${p.vis.toLocaleString("ru-RU")}</td><td class="num">${p.lead}</td><td class="num hide-m">${p.vis ? ((p.lead / p.vis) * 100).toFixed(1).replace(".", ",") + "%" : "–"}</td><td class="hide-m small muted">${p.upd}</td></tr>`).join("")}</tbody>`).join("")}
</table></section>`;
S.stranicy.mount = (v) => {
  const closed = JSON.parse(localStorage.getItem("cms-pg-closed") || "[]");
  const apply = () => $$(".grp-row", v).forEach((r) => { const c = closed.includes(r.dataset.gr); r.classList.toggle("closed", c); $$(".pr", r.parentElement).forEach((x) => x.hidden = c); });
  apply();
  $$(".grp-row", v).forEach((r) => r.onclick = () => { const k = r.dataset.gr, i = closed.indexOf(k); i < 0 ? closed.push(k) : closed.splice(i, 1); localStorage.setItem("cms-pg-closed", JSON.stringify(closed)); apply(); });
  $$("[data-page]", v).forEach((a) => a.onclick = (e) => { e.preventDefault(); pageCard(D.pages.flatMap((g) => g.rows).find((p) => p.url === a.dataset.page)); });
};

function pageCard(p) {
  App.drawer(`<div class="hd"><div><h2>${esc(p.t)}</h2><div class="small muted">${p.url}</div></div><button class="ibtn" data-close style="margin-left:auto" aria-label="Закрыть">${ic("x", "s")}</button></div>
  <div class="bd">
    <h3 style="font-size:13px;margin:0 0 10px">Цифры страницы · 28 дней</h3>
    <div class="kpis" style="grid-template-columns:repeat(3,1fr);margin-bottom:18px">
      <div class="kpi"><div class="l">Показы в поиске</div><div class="v">${(p.vis * 6).toLocaleString("ru-RU")}</div></div>
      <div class="kpi"><div class="l">Заходы</div><div class="v">${p.vis.toLocaleString("ru-RU")}</div></div>
      <div class="kpi"><div class="l">Заявки</div><div class="v">${p.lead}</div></div>
    </div>
    <label class="fld"><span>Заголовок в поиске (title)</span><input class="inp" value="${esc(p.t)} – фитнес-клуб «Баланс» в Краснодаре"><small>58 знаков из 60 · видно целиком</small></label>
    <label class="fld"><span>Описание (description)</span><textarea class="inp" rows="3">Бассейн 25 м, тренажёрный зал, групповые программы. Гостевой визит бесплатно – запишитесь онлайн.</textarea></label>
    <label class="fld"><span>Адрес страницы</span><input class="inp" value="${p.url}"><small>Старый адрес при смене – автоматически 301 на новый</small></label>
    <label class="fld"><span>Картинка для соцсетей</span><button class="btn sm" type="button">${ic("upload", "s")}Загрузить</button></label>
    <div class="lockline">${ic("lock", "s")}<span>AEO/GEO и «Кластер и запросы» – для клиентов на SEO-ведении.</span></div>
  </div>
  <div class="ft"><a class="btn p" href="#/redaktor" data-close>${ic("edit", "s")}Править страницу</a><button class="btn" data-close onclick="App.toast('Сохранено, сайт обновится за минуту')">Сохранить</button><a class="btn g" href="https://${App.site.host}${p.url}" target="_blank" rel="noopener" style="margin-left:auto">${ic("eye", "s")}На сайте</a></div>`);
}

/* Редактор: блоки из библиотеки студии, правка прямо на макете, сетку клиент не ломает */
S.redaktor = () => `
<div class="ed">
  <div class="ed-bar">
    <select class="inp" style="height:32px"><option>/imperial/ – Империал</option><option>/ – Главная</option><option>/abricosovo/</option></select>
    <span class="st"><span class="dotc" style="color:var(--warn)"></span>Черновик: 3 правки, не на сайте</span>
    <div class="seg" style="margin-left:auto"><button class="on" data-dev="d" title="Компьютер">${ic("monitor", "s")}</button><button data-dev="m" title="Телефон">${ic("mobile", "s")}</button></div>
    <button class="ibtn" title="Отменить" onclick="App.toast('Правка отменена')">${ic("undo", "s")}</button>
    <a class="btn sm" href="#/istoriya">${ic("history", "s")}Версии</a>
    <button class="btn sm" onclick="App.toast('Ссылка на просмотр скопирована – можно отправить на согласование')">${ic("eye", "s")}Просмотр</button>
    <button class="btn p sm" onclick="App.toast('Опубликовано. Сайт обновится за 1–2 минуты')">Опубликовать</button>
  </div>
  <aside class="ed-left">
    <h3>Блоки страницы</h3>
    <ul class="layers"><li data-l="0" class="on">${ic("grip", "s")}Первый экран</li><li data-l="1">${ic("grip", "s")}Преимущества</li><li data-l="2">${ic("grip", "s")}Цена</li><li data-l="3">${ic("grip", "s")}Форма заявки</li></ul>
    <h3>Добавить блок</h3>
    ${[["Первый экран", "home"], ["Карточки услуг", "kanban"], ["Цены и тарифы", "tag"], ["Отзывы", "chat"], ["Галерея", "img"], ["Вопросы и ответы", "check"], ["Форма заявки", "form"], ["Карта и контакты", "globe"]].map(([t, i]) => `<div class="blk" draggable="true"><span class="bi">${ic(i, "s")}</span>${t}</div>`).join("")}
    <p class="small muted">Блоки – из библиотеки студии в стиле сайта. Новый блок под задачу делаем мы.</p>
  </aside>
  <div class="canvas-wrap"><div class="canvas" id="cv">
    <section class="cb sel" data-l="0"><span class="tag">Первый экран</span><div class="s-hero"><div class="t">
      <h2 contenteditable="true" spellcheck="false">Фитнес-клуб с бассейном в центре Краснодара</h2>
      <p contenteditable="true" spellcheck="false">Бассейн 25 м, зал 1 200 м², 60 групповых программ в неделю. Первый визит – бесплатно.</p>
      <button class="cta" type="button">Записаться на гостевой визит</button></div><div class="pic">Фото клуба · нажмите, чтобы заменить</div></div></section>
    <section class="cb" data-l="1"><span class="tag">Преимущества</span><div class="s-cards"><h3 contenteditable="true">Почему выбирают «Империал»</h3>
      <div><b contenteditable="true">Бассейн 25 м</b><span contenteditable="true">6 дорожек, детские группы с 3 лет</span></div>
      <div><b contenteditable="true">Открыто с 6:30</b><span contenteditable="true">Успеете до работы, без очередей</span></div>
      <div><b contenteditable="true">Парковка</b><span contenteditable="true">Бесплатно для членов клуба</span></div></div></section>
    <section class="cb" data-l="2"><span class="tag">Цена</span><div class="s-price"><div class="pr" contenteditable="true">38 900 ₽</div><div><b>Безлимит на 12 месяцев</b><div style="color:#666">Цена из каталога: меняется в «Товарах» и сразу везде</div></div></div></section>
    <section class="cb" data-l="3"><span class="tag">Форма заявки</span><div class="s-form"><h3 contenteditable="true">Запишитесь на бесплатный визит</h3><div class="f"><div>Имя</div><div>+7 (___) ___-__-__</div><button type="button">Отправить</button></div></div></section>
  </div></div>
  <aside class="ed-right" id="insp"></aside>
</div>`;
S.redaktor.flush = true;
S.redaktor.mount = (v) => {
  const insp = {
    0: `<h3>Первый экран</h3><label class="fld"><span>Заголовок</span><textarea class="inp" rows="2">Фитнес-клуб с бассейном в центре Краснодара</textarea></label>
      <label class="fld"><span>Кнопка: текст</span><input class="inp" value="Записаться на гостевой визит"></label>
      <label class="fld"><span>Кнопка: действие</span><select class="inp"><option>Открыть форму «Гостевой визит»</option><option>Перейти на страницу…</option><option>Позвонить</option><option>Написать в Telegram</option></select></label>
      <label class="fld"><span>Фото</span><button class="btn sm" type="button">${ic("img", "s")}Выбрать из медиа</button><small>Сожмём в WebP и подгоним под телефон сами</small></label>`,
    1: `<h3>Преимущества</h3><p class="small muted">Карточек: 3. Можно добавить до 6 – сетка перестроится сама.</p><button class="btn sm" type="button">${ic("plus", "s")}Карточка</button>`,
    2: `<h3>Цена</h3><label class="fld"><span>Товар из каталога</span><select class="inp"><option>Безлимит 12 месяцев – 38 900 ₽</option></select><small>Цена подтягивается из «Товаров», поменяли там – поменялось на всех страницах</small></label>`,
    3: `<h3>Форма заявки</h3><label class="fld"><span>Куда приходит</span><input class="inp" value="Заявки + Telegram-бот владельца"></label><label class="fld"><span>Этап по умолчанию</span><select class="inp"><option>Новая</option></select></label><label class="keep"><input type="checkbox" class="chk" checked> Галочка согласия на обработку данных</label>`
  };
  const sel = (k) => {
    $$(".cb", v).forEach((c) => c.classList.toggle("sel", c.dataset.l === String(k)));
    $$(".layers li", v).forEach((c) => c.classList.toggle("on", c.dataset.l === String(k)));
    $("#insp").innerHTML = insp[k] + `<div class="lockline">${ic("lock", "s")}<span>Отступы, шрифты и сетка закреплены дизайном сайта – клиент меняет содержимое, а не вёрстку.</span></div>`;
  };
  sel(0);
  $$(".cb", v).forEach((c) => c.onclick = () => sel(c.dataset.l));
  $$(".layers li", v).forEach((c) => c.onclick = () => { sel(c.dataset.l); $(`.cb[data-l="${c.dataset.l}"]`, v).scrollIntoView({ behavior: "smooth", block: "center" }); });
  $$("[data-dev]", v).forEach((b) => b.onclick = () => { $$("[data-dev]", v).forEach((x) => x.classList.toggle("on", x === b)); $("#cv").classList.toggle("m", b.dataset.dev === "m"); });
  $$("[contenteditable]", v).forEach((el) => el.oninput = () => { $(".ed-bar .st", v).innerHTML = `<span class="dotc" style="color:var(--warn)"></span>Черновик: есть правки, не на сайте`; });
};

const ART = { approve: ["warn", "Ждёт «да»"], sched: ["info", "Запланирована"], pub: ["ok", "Вышла"], upd: ["err", "Обновить"] };
S.blog = () => `
<div class="ph"><div><h1>Блог и завод статей</h1><p>Завод пишет по реальному спросу, проверяет факты и выкладывает по расписанию. Без вашего «да» не выходит.</p></div>
  <div class="act"><button class="btn">${ic("gear", "s")}Расписание: 3 в неделю</button><button class="btn p">${ic("plus", "s")}Статья вручную</button></div></div>
<div class="kpis" style="margin-bottom:18px">
  <div class="kpi"><div class="l">Вышло за месяц</div><div class="v">12</div></div>
  <div class="kpi"><div class="l">Заходы из поиска на статьи</div><div class="v">3 410</div><div class="d up">+26%</div></div>
  <div class="kpi"><div class="l">Заявки со статей</div><div class="v">14</div></div>
  <div class="kpi"><div class="l">Ждут согласования</div><div class="v">3</div></div>
</div>
<div class="tabs"><button class="on">Все</button><button>Ждут «да» · 3</button><button>Запланированы</button><button>Вышли</button><button>Обновить старые · 1</button></div>
<section class="panel"><table class="tbl"><thead><tr><th>Статья</th><th class="hide-m">Клуб</th><th class="hide-m">Откуда тема</th><th>Дата</th><th>Статус</th><th></th></tr></thead><tbody>
${D.articles.map((a, k) => `<tr><td><a class="rowlink" href="#" data-art="${k}">${esc(a.t)}</a></td><td class="hide-m">${a.club}</td><td class="hide-m small muted">${a.src}</td><td class="small">${a.date}</td>
<td><span class="badge ${ART[a.st][0]}">${ART[a.st][1]}</span></td><td>${a.st === "approve" ? `<button class="btn sm p" data-ok="${k}">Да, выпускать</button>` : ""}</td></tr>`).join("")}
</tbody></table></section>`;
S.blog.mount = (v) => {
  $$("[data-ok]", v).forEach((b) => b.onclick = () => { b.closest("tr").querySelector(".badge").outerHTML = `<span class="badge info">Запланирована</span>`; b.remove(); App.toast("Согласовано. Выйдет в свой день и уйдёт на переобход"); });
  $$("[data-art]", v).forEach((a) => a.onclick = (e) => { e.preventDefault(); const x = D.articles[a.dataset.art];
    App.drawer(`<div class="hd"><h2>${esc(x.t)}</h2><button class="ibtn" data-close style="margin-left:auto">${ic("x", "s")}</button></div><div class="bd">
      <dl class="kv"><dt>Статус</dt><dd><span class="badge ${ART[x.st][0]}">${ART[x.st][1]}</span></dd><dt>Выход</dt><dd>${x.date}, 10:00</dd><dt>Тема</dt><dd>${x.src}</dd><dt>Проверка фактов</dt><dd><span class="badge ok">12 из 12 сверены</span></dd><dt>Красный список</dt><dd><span class="badge ok">нарушений нет</span></dd></dl>
      <h3 style="font-size:13px">Начало текста</h3><p class="muted">Плавать зимой полезно, если правильно выходить из бассейна на мороз: высушить голову, подождать 15–20 минут…</p>
      <h3 style="font-size:13px">Куда ещё уйдёт</h3><p><span class="badge">Дзен</span> <span class="badge">ВКонтакте</span> <span class="badge">Яндекс Карты</span></p></div>
      <div class="ft"><button class="btn p" data-close>Открыть в редакторе</button><button class="btn" data-close>Вернуть на доработку</button></div>`); });
};

S.media = () => `
<div class="ph"><div><h1>Медиа</h1><p>Фото и видео сайта. Загружаете с телефона – сжимаем в WebP и подгоняем размеры сами.</p></div><div class="act"><button class="btn p">${ic("upload", "s")}Загрузить</button></div></div>
<div class="grid g4">${["Бассейн", "Зал", "Сауна", "Тренер", "Ресепшн", "Детский клуб", "Йога", "Парковка"].map((t, k) => `
  <figure class="panel" style="margin:0;overflow:hidden"><div style="aspect-ratio:4/3;background:linear-gradient(${120 + k * 20}deg,var(--sf2),var(--ln2));display:grid;place-items:center;color:var(--tx3)">${ic("img")}</div>
  <figcaption style="padding:10px 12px;font-size:13px"><b>${t}</b><div class="muted small">WebP · ${(140 + k * 23)} КБ · на ${k % 3 + 1} стр.</div></figcaption></figure>`).join("")}</div>`;

S.formy = () => `
<div class="ph"><div><h1>Формы и меню</h1><p>Куда уходят заявки с каждой формы и что стоит в меню сайта.</p></div></div>
<div class="grid g2">
  <section class="panel"><div class="hd"><h2>Формы</h2></div><table class="tbl"><tbody>
    ${[["Гостевой визит", "Заявки + бот владельца", 31], ["Квиз «Подбор абонемента»", "Заявки + бот", 12], ["Корпоративным клиентам", "Заявки + почта", 3], ["Перезвоните мне", "Заявки + бот", 9]].map(([t, d, n]) => `<tr><td><b>${t}</b><div class="small muted">${d}</div></td><td class="num">${n} за 28 дн</td><td><span class="badge ok">работает</span></td></tr>`).join("")}
  </tbody></table></section>
  <section class="panel"><div class="hd"><h2>Меню сайта</h2><span class="r"><button class="btn sm">${ic("plus", "s")}Пункт</button></span></div><div class="bd">
    <ul class="layers">${["Клубы", "Услуги", "Цены", "Расписание", "Блог", "Контакты"].map((t) => `<li>${ic("grip", "s")}${t}</li>`).join("")}</ul>
    <p class="small muted">Перетащите, чтобы поменять порядок. На телефоне меню становится нижней панелью.</p></div></section>
</div>`;

S.locked = (item) => `
<div class="ph"><div><h1>${item.t}</h1></div></div>
<div class="locked"><div class="blur">${S.metrikaBody ? S.metrikaBody() : ""}</div>
  <div class="card"><div class="lic">${ic("lock")}</div><h2>${item.id === "pozicii" ? "Это расширенная аналитика" : "Раздел закрыт"}</h2>
  <p class="muted">${item.id === "pozicii" ? "Доступ – только клиентам на постоянном SEO-обслуживании." : "Доступен клиентам на постоянном SEO-ведении по расширенным тарифам."}</p>
  <button class="btn p" onclick="App.toast('Заявка на SEO-ведение отправлена студии')">Узнать про SEO-ведение</button></div></div>`;
