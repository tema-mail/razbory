/* Каркас прототипа: меню, адреса, палитра команд, карточка сбоку, окно, тема. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ic = (n, cls = "") => `<svg class="i ${cls}"><use href="#i-${n}"/></svg>`;
const rub = (n) => n ? n.toLocaleString("ru-RU") + " ₽" : "–";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const App = {
  screens: {},
  site: D.sites[0],
  state: { authed: localStorage.getItem("cms-auth") === "1" || sessionStorage.getItem("cms-auth") === "1" },

  start() {
    window.addEventListener("hashchange", () => this.route());
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); this.cmdk(true); }
      if (e.key === "Escape") { this.cmdk(false); this.drawer(false); }
    });
    $("#scrim").onclick = () => this.drawer(false);
    $("#cmdk").onclick = (e) => { if (e.target.id === "cmdk") this.cmdk(false); };
    this.route();
  },

  flat() { return D.nav.flatMap((g) => g.items); },

  route() {
    const id = location.hash.slice(2) || "svodka";
    if (!this.state.authed && id !== "login") { location.hash = "#/login"; return; }
    if (id === "login") { $("#root").innerHTML = this.screens.login(); this.screens.login.mount?.(); return; }
    const item = this.flat().find((x) => x.id === id) || this.flat()[0];
    if (!$(".app")) this.shell();
    $$(".ni").forEach((a) => a.classList.toggle("on", a.dataset.id === item.id));
    $$(".tabbar a").forEach((a) => a.classList.toggle("on", a.dataset.id === item.id));
    $("#crumb").innerHTML = `<span>${esc(this.site.name)}</span>${ic("right", "s")}<b>${esc(item.t)}</b>`;
    const v = $("#view");
    const fn = item.lock ? () => this.screens.locked(item) : this.screens[item.id];
    v.className = "view" + (fn.flush ? " flush" : "");
    v.innerHTML = fn();
    v.scrollTop = 0;
    fn.mount && fn.mount(v);
    $(".side").classList.remove("open");
    document.title = item.t + " – Дефорд CMS";
  },

  shell() {
    const mini = localStorage.getItem("cms-mini") === "1";
    const closed = JSON.parse(localStorage.getItem("cms-closed") || "[]");
    const nav = D.nav.map((g) => `
      <div class="ng ${closed.includes(g.g) ? "closed" : ""}" data-g="${g.g}">
        ${g.g ? `<button type="button" aria-expanded="${!closed.includes(g.g)}"><span>${g.g}</span>${ic("chev", "s chev")}</button>` : ""}
        <div class="nl">${g.items.map((x) => `
          <a class="ni" href="#/${x.id}" data-id="${x.id}" title="${x.t}">${ic(x.i)}<span>${x.t}</span>
          ${x.lock ? `<i class="lk">${ic("lock", "s")}</i>` : x.cnt ? `<em class="cnt">${x.cnt}</em>` : ""}</a>`).join("")}
        </div>
      </div>`).join("");
    $("#root").innerHTML = `
    <div class="app ${mini ? "mini" : ""}">
      <aside class="side">
        <a class="brand" href="#/svodka" title="На главный экран кабинета"><span class="logo">${ic("spark", "s")}</span><b>Дефорд CMS</b></a>
        <button class="site-sw" id="sitesw" type="button"><span class="fav">${this.site.ini}</span><div><b>${this.site.name}</b><small>${this.site.host}</small></div>${ic("chev", "s")}</button>
        <nav class="nav">${nav}</nav>
        <div class="side-ft">
          <button class="btn g sm" id="mini" type="button" title="Свернуть меню">${ic("side", "s")}<span class="txt">Свернуть</span></button>
          <button class="btn g sm" id="theme" type="button" title="Тема">${ic("moon", "s")}<span class="txt">Тема</span></button>
        </div>
      </aside>
      <div class="main">
        <header class="top">
          <button class="ibtn mob-only" id="burger" type="button" aria-label="Меню">${ic("menu")}</button>
          <div class="crumbs" id="crumb"></div>
          <button class="search" id="srch" type="button">${ic("search", "s")}<span>Поиск и команды</span><kbd>⌘K</kbd></button>
          <span class="demo">Прототип · данные – пример</span>
          <a class="ibtn" href="https://${this.site.host}" target="_blank" rel="noopener" title="Открыть сайт">${ic("globe", "s")}</a>
          <button class="ibtn" type="button" title="Уведомления" onclick="App.toast('3 новых: 2 заявки, 1 статья ждёт согласования')">${ic("bell", "s")}<i class="dot"></i></button>
          <button class="ava" type="button" title="Выйти" id="logout">АГ</button>
        </header>
        <main class="view" id="view"></main>
      </div>
      <nav class="tabbar">
        ${["svodka:home:Сводка", "zayavki:kanban:Заявки", "dialogi:chat:Диалоги", "stranicy:file:Сайт", "metrika:chart:Цифры"].map((s) => {
          const [id, i, t] = s.split(":"); return `<a href="#/${id}" data-id="${id}">${ic(i)}${t}</a>`; }).join("")}
      </nav>
    </div>`;
    $$(".ng>button").forEach((b) => b.onclick = () => {
      const g = b.parentElement; g.classList.toggle("closed");
      b.setAttribute("aria-expanded", !g.classList.contains("closed"));
      localStorage.setItem("cms-closed", JSON.stringify($$(".ng.closed").map((x) => x.dataset.g)));
    });
    $("#mini").onclick = () => { const a = $(".app"); a.classList.toggle("mini"); localStorage.setItem("cms-mini", a.classList.contains("mini") ? "1" : "0"); };
    $("#theme").onclick = () => this.theme();
    $("#burger").onclick = () => $(".side").classList.toggle("open");
    $("#srch").onclick = () => this.cmdk(true);
    $("#sitesw").onclick = () => this.siteSwitch();
    $("#logout").onclick = () => { localStorage.removeItem("cms-auth"); sessionStorage.removeItem("cms-auth"); this.state.authed = false; location.hash = "#/login"; $("#root").innerHTML = ""; this.route(); };
    this.themeIcon();
  },

  theme() {
    const d = document.documentElement, n = d.dataset.theme === "dark" ? "light" : "dark";
    d.dataset.theme = n; localStorage.setItem("cms-theme", n); this.themeIcon();
  },
  themeIcon() { const b = $("#theme use"); if (b) b.setAttribute("href", document.documentElement.dataset.theme === "dark" ? "#i-sun" : "#i-moon"); },

  siteSwitch() {
    this.dialog(`<div class="bd"><h2>Сайты студии</h2><p class="muted">Один вход – все сайты, к которым есть доступ. Клиент видит только свой.</p>
      <div class="grid" style="gap:8px;margin-top:12px">${D.sites.map((s) => `
        <button class="site-sw" style="width:100%;margin:0" data-s="${s.id}" type="button"><span class="fav">${s.ini}</span><div><b>${s.name}</b><small>${s.host}</small></div>${s.id === this.site.id ? `<span class="badge acc" style="margin-left:auto">открыт</span>` : ""}</button>`).join("")}
      </div></div><div class="ft"><button class="btn" value="x">Закрыть</button></div>`, (dlg) => {
      $$("[data-s]", dlg).forEach((b) => b.onclick = () => {
        this.site = D.sites.find((s) => s.id === b.dataset.s); dlg.close(); $("#root").innerHTML = ""; this.route();
        this.toast("Открыт " + this.site.host);
      });
    });
  },

  cmdk(open) {
    const box = $("#cmdk");
    box.classList.toggle("open", open);
    if (!open) return;
    const acts = [
      ...this.flat().map((x) => ({ t: x.t, i: x.i, go: "#/" + x.id })),
      { t: "Создать страницу", i: "plus", go: "#/redaktor" },
      { t: "Новая статья в блог", i: "pen", go: "#/blog" },
      { t: "Добавить товар", i: "box", go: "#/tovary" },
      { t: "Переключить тему", i: "moon", fn: () => this.theme() }
    ];
    const inp = $("#cmdk-in"), ls = $("#cmdk-ls");
    let sel = 0, cur = acts;
    const draw = () => { ls.innerHTML = cur.slice(0, 12).map((a, k) => `<li class="${k === sel ? "on" : ""}" data-k="${k}">${ic(a.i, "s")}${a.t}</li>`).join("") || `<li class="muted">Ничего не нашлось – попробуйте «заявки» или «страница»</li>`; };
    const run = (a) => { if (!a) return; this.cmdk(false); a.fn ? a.fn() : (location.hash = a.go); };
    inp.value = ""; draw(); setTimeout(() => inp.focus(), 10);
    inp.oninput = () => { const q = inp.value.toLowerCase(); cur = acts.filter((a) => a.t.toLowerCase().includes(q)); sel = 0; draw(); };
    inp.onkeydown = (e) => {
      if (e.key === "ArrowDown") { sel = Math.min(sel + 1, cur.length - 1); draw(); e.preventDefault(); }
      if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); }
      if (e.key === "Enter") run(cur[sel]);
    };
    ls.onclick = (e) => { const li = e.target.closest("li[data-k]"); if (li) run(cur[+li.dataset.k]); };
  },

  drawer(html) {
    const d = $("#drawer"), s = $("#scrim");
    if (html === false) { d.classList.remove("open"); s.classList.remove("open"); d.setAttribute("aria-hidden", "true"); return; }
    d.innerHTML = html; d.classList.add("open"); s.classList.add("open"); d.setAttribute("aria-hidden", "false");
    $$("[data-close]", d).forEach((b) => b.onclick = () => this.drawer(false));
    return d;
  },

  dialog(html, mount) {
    const dlg = $("#dlg");
    dlg.innerHTML = `<form method="dialog">${html}</form>`;
    dlg.showModal(); mount && mount(dlg);
    return dlg;
  },

  /* Удаление – окно с тремя выходами, архив первым (правило всех ЛК 27.10) */
  askDelete(what, onArchive, onDelete) {
    this.dialog(`<div class="bd"><h2>Удалить ${what}?</h2>
      <p class="muted">Удаление сотрёт запись вместе с комментариями и историей. Отменить будет нельзя. Безопаснее перенести в архив: запись уйдёт из списка, но останется в цифрах и вернётся одной кнопкой.</p></div>
      <div class="ft"><button class="btn p" value="arc">${ic("archive", "s")}Перенести в архив</button>
      <button class="btn d" value="del">${ic("trash", "s")}Удалить навсегда</button><button class="btn g" value="x">Отмена</button></div>`, (dlg) => {
      dlg.onclose = () => { if (dlg.returnValue === "arc") onArchive(); if (dlg.returnValue === "del") onDelete(); dlg.onclose = null; };
    });
  },

  toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(this._tt); this._tt = setTimeout(() => el.classList.remove("show"), 2600); }
};
