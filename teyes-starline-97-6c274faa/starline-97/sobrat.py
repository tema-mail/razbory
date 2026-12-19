#!/usr/bin/env python3
"""Страница «Сигнализации StarLine 97 – 4 варианта» как страница сайта teyes-sibir.ru.

Берёт живую страницу https://teyes-sibir.ru/services/starline/ (шапка, меню, подвал, стили .tsb),
меняет блок контента rec4688392201 на свой, ставит noindex и абсолютные адреса сайта.
Запуск: python3 sobrat.py  → index.html рядом.
"""
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).parent
LIVE = "https://teyes-sibir.ru"
NB = "\u00a0"

src = subprocess.run(["curl", "-sL", "--compressed", "-A", "Mozilla/5.0", LIVE + "/services/starline/"],
                     capture_output=True, text=True, check=True).stdout
assert 'id="rec4688392201"' in src, "на живой странице нет блока контента"

a = src.find('<div id="rec4688392201"')
b = src.find('<div id="rec787788112"')
rec = src[a:b]
css = re.search(r'<div class="tsb"[^>]*>\s*<style>(.*?)</style>', rec, re.S).group(1)

ICO = {
    "fob": '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="3.5"/><rect x="9.3" y="5.5" width="5.4" height="4.2" rx="1"/><circle cx="12" cy="13.5" r="1.1"/><circle cx="12" cy="17.5" r="1.1"/></svg>',
    "app": '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.6"/><path d="M10.5 18.5h3"/><path d="M9.4 9.4a3.7 3.7 0 0 1 5.2 0M10.8 11.2a1.7 1.7 0 0 1 2.4 0"/></svg>',
    "gps": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10.5" r="2.4"/></svg>',
}
CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>'

KITS = [
    dict(slug="e97-lora-eco", name="StarLine E97 LoRa ECO", tag="Брелок", ico=["fob"], price="18 150",
         alt="Комплект StarLine E97 LoRa ECO: коробка и брелок с экраном",
         points=[f"Охрана и{NB}автозапуск с{NB}брелока", f"Брелок с{NB}экраном показывает, что с{NB}машиной"],
         who=f"Машина стоит у{NB}дома или у{NB}работы, рядом с{NB}вами"),
    dict(slug="s97-gsm", name="StarLine S97 GSM", tag="Телефон", ico=["app"], price="20 650",
         alt="Комплект StarLine S97: коробка, приложение на телефоне и метка",
         points=[f"Прогрев и{NB}охрана из{NB}приложения с{NB}любого расстояния", f"Вместо брелока – метка: машина узнаёт хозяина"],
         who=f"Машина стоит далеко, а{NB}телефон всегда с{NB}собой"),
    dict(slug="s97-gps", name="StarLine S97 GPS", tag="Телефон + GPS", ico=["app", "gps"], price="25 450", gps=True,
         alt="Комплект StarLine S97 GPS: коробка, приложение, метка и GPS-антенна",
         points=[f"Всё, что в{NB}S97 GSM", f"В приложении видно, где машина и{NB}как она ехала"],
         who=f"Важно знать, где машина, и{NB}найти её при угоне"),
    dict(slug="e97-gsm-gps", name="StarLine E97 GSM GPS", tag="Всё сразу", ico=["fob", "app", "gps"], price="30 400", gps=True,
         alt="Комплект StarLine E97 GSM GPS: коробка, брелок с экраном, приложение и GPS-антенна",
         points=[f"Брелок с{NB}экраном и{NB}управление с{NB}телефона", f"GPS: машина всегда на{NB}карте"],
         who=f"Нужен максимум и{NB}запасной способ управления"),
]

def kit_card(k):
    icons = "".join(f'<span class="tsb-kit__i">{ICO[i]}</span>' for i in k["ico"])
    ant = ('<figure class="tsb-kit__ant"><img src="assets/foto/gps-antenna.webp" width="460" height="266" loading="lazy" '
           'decoding="async" alt="GPS-антенна StarLine из комплекта"><figcaption>+ GPS-антенна</figcaption></figure>') if k.get("gps") else ""
    pts = "".join(f"<li>{CHECK}<span>{p}</span></li>" for p in k["points"])
    return f'''<article class="tsb-kit tsb-card">
 <div class="tsb-kit__media{' tsb-kit__media--gps' if ant else ''}"><img class="tsb-kit__img" src="assets/foto/{k["slug"]}.webp" width="500" height="290" loading="lazy" decoding="async" alt="{k["alt"]}">{ant}</div>
 <div class="tsb-kit__body">
  <div class="tsb-kit__top"><span class="tsb-kit__tag">{k["tag"]}</span><span class="tsb-kit__icons">{icons}</span></div>
  <h3>{k["name"]}</h3>
  <ul class="tsb-kit__pts">{pts}</ul>
  <p class="tsb-kit__who">{k["who"]}</p>
  <div class="tsb-kit__foot"><div class="tsb-kit__price">{k["price"]}{NB}₽<span>комплект без установки</span></div>
  <a class="tsb-btn" href="https://t.me/teyesnsk" target="_blank" rel="noopener">Подобрать</a></div>
 </div>
</article>'''

ROWS = [  # строка сравнения: признак и есть ли он у E97 ECO, S97 GSM, S97 GPS, E97 GSM GPS
    ("Автозапуск и прогрев", [1, 1, 1, 1]),
    ("Брелок с экраном", [1, 0, 0, 1]),
    ("Управление с телефона из любого места", [0, 1, 1, 1]),
    ("Метка владельца", [0, 1, 1, 1]),
    ("GPS: где машина сейчас", [0, 0, 1, 1]),
]
SHORT = ["E97\u00a0LoRa\u00a0ECO", "S97\u00a0GSM", "S97\u00a0GPS", "E97\u00a0GSM\u00a0GPS"]

def compare():
    yes = f'<span class="tsb-yes" aria-label="есть">{CHECK}</span>'
    no = '<span class="tsb-no" aria-label="нет">–</span>'
    head = "".join(f"<th scope=\"col\">{s}</th>" for s in SHORT)
    body = "".join(
        f'<tr><th scope="row">{name}</th>' + "".join(f"<td>{yes if v else no}</td>" for v in vals) + "</tr>"
        for name, vals in ROWS)
    body += '<tr class="tsb-cmp__price"><th scope="row">Комплект</th>' + "".join(
        f"<td>{k['price']}{NB}₽</td>" for k in KITS) + "</tr>"
    mob = "".join(
        f'<li><b>{name}</b><span>{", ".join(SHORT[i] for i, v in enumerate(vals) if v)}</span></li>'
        for name, vals in ROWS)
    return f'''<div class="tsb-cmp tsb-card"><table><thead><tr><th scope="col"><span class="tsb-sr">Что умеет</span></th>{head}</tr></thead><tbody>{body}</tbody></table></div>
<ul class="tsb-cmp-m tsb-card">{mob}</ul>'''

CHOOSE = [
    ("Машина ночует у дома, прогреваете из окна", "E97 LoRa ECO"),
    ("Машина далеко, а телефон всегда с собой", "S97 GSM"),
    ("Важно видеть, где машина, и найти её при угоне", "S97 GPS"),
    ("Нужно всё: брелок, телефон и GPS", "E97 GSM GPS"),
]

EXTRA_CSS = """
.tsb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.tsb .tsb-kits{display:grid;gap:var(--tsb-sp-5);grid-template-columns:minmax(0,1fr)}
.tsb .tsb-kit{display:flex;flex-direction:column;min-width:0;overflow:clip;transition:box-shadow .25s var(--tsb-ease)}
.tsb .tsb-kit:hover{box-shadow:var(--tsb-shadow-hover)}
.tsb-kit__media{position:relative;display:flex;align-items:center;justify-content:center;aspect-ratio:16/9;padding:var(--tsb-sp-4);background:var(--tsb-soft)}
.tsb .tsb-kit__img{width:100%;max-width:500px;height:100%;object-fit:contain}
.tsb-kit__media--gps{justify-content:flex-start}
.tsb .tsb-kit__media--gps{justify-content:center;padding-right:24%}.tsb .tsb-kit__media--gps .tsb-kit__img{width:100%}
.tsb-kit__ant{position:absolute;right:var(--tsb-sp-3);bottom:var(--tsb-sp-3);width:22%;max-width:150px;margin:0;text-align:center}
.tsb-kit__ant figcaption{margin-top:-4px;font-size:var(--tsb-fs-xs);font-weight:700;color:var(--tsb-blue);white-space:nowrap}
.tsb-kit__body{display:flex;flex-direction:column;gap:var(--tsb-sp-3);flex:1;padding:var(--tsb-sp-5)}
.tsb-kit__top{display:flex;align-items:center;justify-content:space-between;gap:var(--tsb-sp-2)}
.tsb-kit__tag{padding:2px var(--tsb-sp-3);border-radius:var(--tsb-r-pill);background:var(--tsb-sky-2);color:var(--tsb-blue);font-size:var(--tsb-fs-xs);font-weight:700}
.tsb-kit__icons{display:flex;gap:6px}
.tsb-kit__i svg{width:22px;height:22px;fill:none;stroke:var(--tsb-blue);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tsb .tsb-kit h3{font-size:var(--tsb-fs-card);color:var(--tsb-ink-strong)}
.tsb-kit__pts{display:grid;gap:var(--tsb-sp-2);margin:0;padding:0;list-style:none;font-size:var(--tsb-fs-small);color:var(--tsb-body)}
.tsb-kit__pts li{display:flex;gap:var(--tsb-sp-2)}
.tsb-kit__pts svg{flex:none;width:18px;height:18px;margin-top:2px;fill:none;stroke:var(--tsb-blue);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.tsb .tsb-kit__who{padding-top:var(--tsb-sp-3);border-top:1px solid var(--tsb-line);font-size:var(--tsb-fs-small);color:var(--tsb-muted)}
.tsb-kit__foot{display:flex;align-items:flex-end;justify-content:space-between;gap:var(--tsb-sp-3);margin-top:auto;padding-top:var(--tsb-sp-2)}
.tsb-kit__price{font-size:var(--tsb-fs-num);font-weight:700;line-height:1.1;color:var(--tsb-ink-strong);white-space:nowrap}
.tsb-kit__price span{display:block;margin-top:2px;font-size:var(--tsb-fs-xs);font-weight:400;color:var(--tsb-muted)}
.tsb .tsb-kit__foot .tsb-btn{padding-inline:18px}
.tsb .tsb-note{max-width:44rem;margin:var(--tsb-sp-5) auto 0;font-size:var(--tsb-fs-small);color:var(--tsb-muted);text-align:center}

.tsb-cmp{display:none;max-width:1000px;margin-inline:auto;padding:var(--tsb-sp-3) var(--tsb-sp-6);overflow-x:auto}
.tsb-cmp table{width:100%;border-collapse:collapse;font-size:var(--tsb-fs-small)}
.tsb-cmp th,.tsb-cmp td{padding:14px 10px;border-bottom:1px solid var(--tsb-line);text-align:center;color:var(--tsb-ink)}
.tsb-cmp thead th{font-size:var(--tsb-fs-small);font-weight:700;color:var(--tsb-ink-strong)}
.tsb-cmp tbody th{text-align:left;font-weight:600}
.tsb-cmp tr:last-child th,.tsb-cmp tr:last-child td{border-bottom:0}
.tsb-cmp__price td{font-size:1.125rem;font-weight:700;color:var(--tsb-ink-strong)}
.tsb-yes{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--tsb-sky-2)}
.tsb-yes svg{width:16px;height:16px;fill:none;stroke:var(--tsb-blue);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.tsb-no{color:#b8bec6;font-size:1.25rem}
.tsb-cmp-m{display:grid;gap:0;max-width:640px;margin:0 auto;padding:var(--tsb-sp-2) var(--tsb-sp-5);list-style:none}
.tsb-cmp-m li{display:flex;flex-direction:column;gap:2px;padding:var(--tsb-sp-3) 0;border-bottom:1px solid var(--tsb-line);font-size:var(--tsb-fs-small)}
.tsb-cmp-m li:last-child{border-bottom:0}
.tsb-cmp-m b{color:var(--tsb-ink-strong)}
.tsb-cmp-m span{color:var(--tsb-muted)}

.tsb-pick{display:grid;gap:var(--tsb-sp-3);margin:0;padding:0;list-style:none}
.tsb-pick li{display:flex;flex-direction:column;gap:2px;padding:var(--tsb-sp-4) var(--tsb-sp-5);border-radius:var(--tsb-r);background:rgba(255,255,255,.12)}
.tsb-pick span{color:var(--tsb-on-color-muted);font-size:var(--tsb-fs-small)}
.tsb-pick b{color:var(--tsb-on-color);font-size:1.0625rem}

@media (min-width:600px){.tsb .tsb-kits{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:760px){.tsb-cmp{display:block}.tsb-cmp-m{display:none}}
@media (min-width:900px){.tsb-pick{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:900px){.tsb .tsb-kits{gap:var(--tsb-sp-6)}.tsb-kit__body{padding:var(--tsb-sp-6)}}
"""

choose = "".join(f"<li><span>{s}</span><b>→ {m}</b></li>" for s, m in CHOOSE)

content = f'''<div class="tsb" data-tsb-ver="starline-97"><style>{css}{EXTRA_CSS}</style>
<section class="tsb-hero" aria-labelledby="tsb-h1">
 <img class="tsb-hero__bg" src="/assets/tild6133-3864-4337-b562-323530656139/fob_starline_hero.webp" width="1680" height="699" fetchpriority="high" decoding="async" alt="Брелок StarLine с экраном в руке водителя">
 <div class="tsb-hero__tint"></div>
 <div class="tsb-wrap tsb-hero__content">
  <nav aria-label="Хлебные крошки"><ol class="tsb-crumbs"><li><a href="/">Главная</a></li><li><a href="/services">Услуги</a></li><li><a href="/services/alarm_installation">Сигнализации</a></li><li><a href="/services/starline">StarLine</a></li><li aria-current="page">StarLine 97</li></ol></nav>
  <h1 id="tsb-h1">Сигнализации StarLine 97: 4{NB}варианта с{NB}автозапуском</h1>
  <p class="tsb-hero__lead">Выберите, как управлять машиной: брелоком, с{NB}телефона или и{NB}тем и{NB}другим. Автозапуск и{NB}прогрев есть во{NB}всех четырёх. Цены за{NB}комплект от{NB}18{NB}150{NB}₽, установку считаем под вашу машину.</p>
  <div class="tsb-actions"><a class="tsb-btn" href="https://t.me/teyesnsk" target="_blank" rel="noopener">Подобрать комплект в Telegram</a><a class="tsb-btn tsb-btn--light" href="tel:+79954379266">Позвонить: +7 (995) 437-92-66</a></div>
 </div>
</section>

<section class="tsb-sec" aria-labelledby="tsb-kits-h"><div class="tsb-wrap">
 <h2 class="tsb-title" id="tsb-kits-h">4 комплекта StarLine 97</h2>
 <p class="tsb-intro">От простого брелока до полного комплекта с{NB}телефоном и{NB}GPS. На{NB}фото – что лежит в{NB}коробке.</p>
 <div class="tsb-kits">{"".join(kit_card(k) for k in KITS)}</div>
 <p class="tsb-note">Цены – за{NB}комплект оборудования StarLine. Установка с{NB}автозапуском – от{NB}12{NB}000{NB}₽, итоговую сумму называем после подбора под машину. Гарантия на{NB}установку 12{NB}месяцев.</p>
</div></section>

<section class="tsb-sec" aria-labelledby="tsb-cmp-h" style="padding-top:0"><div class="tsb-wrap">
 <h2 class="tsb-title" id="tsb-cmp-h">Чем отличаются</h2>
 {compare()}
</div></section>

<section class="tsb-band tsb-sec" aria-labelledby="tsb-pick-h"><div class="tsb-wrap tsb-band__in">
 <div><h2 id="tsb-pick-h">Какой выбрать</h2><p class="tsb-band__more" style="margin-top:0">Не{NB}уверены – напишите марку, модель и{NB}год машины в{NB}Telegram. Подскажем комплект и{NB}сразу назовём цену установки.</p>
 <div class="tsb-actions" style="margin-top:var(--tsb-sp-5)"><a class="tsb-btn tsb-btn--light" href="https://t.me/teyesnsk" target="_blank" rel="noopener">Написать в Telegram</a></div></div>
 <ul class="tsb-pick">{choose}</ul>
</div></section>

<section class="tsb-sec" id="tsb-cta" aria-labelledby="tsb-cta-h"><div class="tsb-wrap">
 <div class="tsb-contact tsb-card">
  <h2 id="tsb-cta-h">Записаться на установку StarLine</h2>
  <p class="tsb-contact__lead">Назовите марку, модель и{NB}год. Ответим, какой из{NB}четырёх комплектов подойдёт, сколько займёт установка и{NB}когда можно приехать.</p>
  <dl class="tsb-dl"><div><dt>Адрес</dt><dd>Новосибирск, ул. Сухарная 35, корпус 13, 1{NB}этаж, помещение 110</dd></div><div><dt>Время работы</dt><dd>пн–пт с{NB}11:00 до{NB}19:00, сб–вс выходной</dd></div><div><dt>Оплата</dt><dd>Долями от{NB}Т-Банка, карта, Яндекс Пэй и{NB}Сплит, наличные</dd></div></dl>
  <div class="tsb-actions"><a class="tsb-btn" href="tel:+79954379266">Позвонить: +7 (995) 437-92-66</a><a class="tsb-btn tsb-btn--line" href="https://t.me/teyesnsk" target="_blank" rel="noopener">Написать в Telegram</a></div>
 </div>
 <ul class="tsb-chips" aria-label="Ещё по теме"><li><a href="/services/starline">Установка StarLine</a></li><li><a href="/services/alarm_installation">Все сигнализации</a></li><li><a href="/store/signaling">Каталог сигнализаций</a></li><li><a href="/works">Все наши работы</a></li></ul>
</div></section>
</div>'''

new_rec = ('<div id="rec4688392201" class="r t-rec" style=" " data-animationappear="off" data-record-type="131"> <!-- T123 --> '
           '<div class="t123"> <div class="t-container_100 "> <div class="t-width t-width_100 "> <!-- nominify begin --> '
           + content + ' <!-- nominify end --> </div> </div> </div> </div> ')
page = src[:a] + new_rec + src[b:]

# голова: заголовок, описание, без индексации (черновик), без канонического адреса чужой страницы
title = "Сигнализации StarLine 97: 4 варианта с автозапуском – цены | TEYES SIBIR"
desc = "StarLine E97 LoRa ECO, S97 GSM, S97 GPS и E97 GSM GPS: чем отличаются и сколько стоят комплекты. Установка в Новосибирске, гарантия 12 месяцев."
page = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", page, count=1, flags=re.S)
page = re.sub(r'(<meta name="description" content=")[^"]*', r"\g<1>" + desc, page, count=1)
page = re.sub(r'(<meta property="og:title" content=")[^"]*', r"\g<1>" + title, page)
page = re.sub(r'(<meta property="og:description" content=")[^"]*', r"\g<1>" + desc, page)
page = re.sub(r'<link rel="canonical"[^>]*>', "", page)
page = re.sub(r'<meta name="robots"[^>]*>', "", page)
page = page.replace("</head>", '<meta name="robots" content="noindex, nofollow" /></head>', 1)
# разметка старой страницы (FAQ, услуга) к этой не относится
page = re.sub(r'<script type="application/ld\+json">.*?</script>', "", page, flags=re.S)
# адреса сайта – абсолютные (черновик живёт не на домене сайта)
page = re.sub(r'((?:src|href|data-original|data-content-cover-bg|data-img-zoom-url)=["\'])/(?!/)', r"\g<1>" + LIVE + "/", page)
page = re.sub(r'url\((["\']?)/(?!/)', r"url(\g<1>" + LIVE + "/", page)
page = page.replace('@import url("/assets/', f'@import url("{LIVE}/assets/')

(HERE / "index.html").write_text(page, encoding="utf-8")
print("собрано:", HERE / "index.html", len(page))
