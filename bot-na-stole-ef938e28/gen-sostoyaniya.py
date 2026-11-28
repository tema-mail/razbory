#!/usr/bin/env python3
"""Генератор живого каталога: 20 состояний Тота и 10 диалогов -> секции в stranitsa.md.

Каждое состояние – мини-Тот на базе приложения с той же геометрией SVG (viewBox 0 0 80 84),
свой набор глаз/рта/бейджа/эффекта и CSS-анимация. Запуск: python3 gen-sostoyaniya.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MD = ROOT / "stranitsa.md"

BODY = ('<rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" '
        'stroke="rgba(150,255,190,.25)" stroke-width="1.2"/>'
        '<ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/>')

DEFS = '''<svg width="0" height="0" style="position:absolute"><defs>
<linearGradient id="bGrad" x1="0" y1="0" x2=".6" y2="1">
<stop offset="0" stop-color="#1e9e5a"/><stop offset="1" stop-color="#0a3a24"/>
</linearGradient>
<linearGradient id="bGradRed" x1="0" y1="0" x2=".6" y2="1">
<stop offset="0" stop-color="#c2463a"/><stop offset="1" stop-color="#4a100a"/>
</linearGradient>
<radialGradient id="shGrad" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="rgba(60,180,120,.4)"/><stop offset="1" stop-color="rgba(60,180,120,0)"/>
</radialGradient>
<filter id="stGlow" x="-80%" y="-80%" width="260%" height="260%">
<feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
</defs></svg>'''

# --- элементы ---
def eyes(kind):
    if kind == "normal":
        return ('<g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/>'
                '<ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g>')
    if kind == "wide":
        return ('<g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="7.5" ry="11" fill="#f0fff6"/>'
                '<ellipse class="st-eye" cx="52" cy="38" rx="7.5" ry="11" fill="#f0fff6"/></g>')
    if kind == "closed":
        return ('<g stroke="#d9fbe8" stroke-width="3" stroke-linecap="round" fill="none">'
                '<path d="M22 40 L34 40"/><path d="M46 40 L58 40"/></g>')
    if kind == "half":
        return ('<g filter="url(#stGlow)"><ellipse cx="28" cy="40" rx="6" ry="6.5" fill="#f0fff6"/>'
                '<ellipse cx="52" cy="40" rx="6" ry="6.5" fill="#f0fff6"/></g>'
                '<rect x="19" y="34" width="20" height="14" fill="#0e3a24"/>'
                '<rect x="41" y="34" width="20" height="14" fill="#0e3a24"/>')
    if kind == "arc":
        return ('<g stroke="#d9fbe8" stroke-width="3.5" stroke-linecap="round" fill="none" filter="url(#stGlow)">'
                '<path d="M21 41 Q28 30 35 41"/><path d="M45 41 Q52 30 59 41"/></g>')
    if kind == "sad":
        return ('<g stroke="#d9fbe8" stroke-width="3.5" stroke-linecap="round" fill="none">'
                '<path d="M22 36 Q28 42 34 36"/><path d="M46 36 Q52 42 58 36"/></g>')
    if kind == "scan":
        return ('<g filter="url(#stGlow)" class="st-scan"><ellipse cx="28" cy="38" rx="6" ry="10" fill="#f0fff6"/>'
                '<ellipse cx="52" cy="38" rx="6" ry="10" fill="#f0fff6"/></g>')
    return ""

def mouth(kind):
    if kind == "smile":
        return '<path d="M34 51 Q40 57 46 51" fill="none" stroke="#d9fbe8" stroke-width="3" stroke-linecap="round"/>'
    if kind == "sad":
        return '<path d="M34 56 Q40 50 46 56" fill="none" stroke="rgba(217,251,232,.7)" stroke-width="3" stroke-linecap="round"/>'
    if kind == "flat":
        return '<path d="M34 53 L46 53" fill="none" stroke="rgba(217,251,232,.7)" stroke-width="3" stroke-linecap="round"/>'
    if kind == "talk":
        return ('<ellipse class="st-talk" cx="40" cy="53" rx="6" ry="4" fill="#0e3a24" stroke="#d9fbe8" stroke-width="2"/>')
    if kind == "o":
        return '<ellipse cx="40" cy="53" rx="4.5" ry="5.5" fill="#0e3a24" stroke="#d9fbe8" stroke-width="2"/>'
    return ""

def badge(kind):
    if kind == "green":
        return ('<circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/>')
    if kind == "red":
        return ('<circle class="st-badge" cx="62" cy="12" r="5" fill="#ef4444" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/>')
    if kind == "yellow":
        return ('<circle class="st-badge" cx="62" cy="12" r="5" fill="#fbbf24" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/>')
    if kind == "spin":
        return ('<circle class="st-spin" cx="62" cy="12" r="6" fill="none" stroke="#34d399" stroke-width="2.5" '
                'stroke-dasharray="14 12" stroke-linecap="round"/>')
    if kind == "check":
        return ('<circle class="st-flash" cx="62" cy="12" r="6.5" fill="#34d399"/>'
                '<path d="M59.4 12 L61.2 13.8 L64.8 10.2" fill="none" stroke="#062e1c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')
    if kind == "shield":
        return ('<path class="st-flash" d="M57 8 L62 5 L67 8 L67 13 Q62 18 57 13 Z" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.3"/>'
                '<path d="M59.6 11 L61.2 12.6 L64.6 9" fill="none" stroke="#062e1c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>')
    if kind == "shield_red":
        return ('<path class="st-shake" d="M57 8 L62 5 L67 8 L67 13 Q62 18 57 13 Z" fill="#ef4444" stroke="rgba(10,30,20,.8)" stroke-width="1.3"/>'
                '<path d="M59.8 9.4 L64.2 13.4 M64.2 9.4 L59.8 13.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>')
    if kind == "ring":
        return ('<circle class="st-ring" cx="62" cy="12" r="6" fill="none" stroke="#7ef0b2" stroke-width="2.5" '
                'stroke-dasharray="28 10" stroke-linecap="round" transform="rotate(-90 62 12)"/>')
    return ""

def fx(kind):
    if kind == "wave":
        return ('<g fill="none" stroke="#7ef0b2" stroke-width="1.6" stroke-linecap="round" opacity=".8">'
                '<path class="st-w1" d="M16 30 Q13 40 16 50"/><path class="st-w2" d="M12 27 Q8 40 12 53"/></g>')
    if kind == "zzz":
        return ('<g fill="none" stroke="rgba(160,220,190,.8)" stroke-width="2" stroke-linecap="round">'
                '<path class="st-z1" d="M66 26 L73 26 L66 33 L73 33"/>'
                '<path class="st-z2" d="M70 16 L76 16 L70 22 L76 22"/></g>')
    if kind == "question":
        return ('<g class="st-q"><circle cx="66" cy="22" r="7.5" fill="#fbbf24" stroke="rgba(10,30,20,.8)" stroke-width="1.3"/>'
                '<text x="66" y="26.4" text-anchor="middle" font-size="9.5" font-weight="700" fill="#06281a">?</text></g>')
    if kind == "orbit":
        return ('<g class="st-orbit"><circle cx="40" cy="44" r="34" fill="none" stroke="rgba(126,240,178,.3)" stroke-width="1" stroke-dasharray="3 4"/>'
                '<circle cx="74" cy="44" r="3" fill="#7ef0b2"/><circle cx="6" cy="44" r="3" fill="#7ef0b2" opacity=".7"/></g>')
    if kind == "particles":
        return ('<g><circle class="st-p1" cx="40" cy="30" r="2.6" fill="#7ef0b2"/>'
                '<circle class="st-p2" cx="52" cy="26" r="2.2" fill="#a78bfa"/>'
                '<circle class="st-p3" cx="28" cy="26" r="2.2" fill="#fff"/></g>')
    if kind == "brackets":
        return ('<g class="st-br"><text x="40" y="56" text-anchor="middle" font-size="13" font-weight="800" '
                'fill="#d9fbe8" font-family="monospace">&lt;/&gt;</text></g>')
    if kind == "bar":
        return ('<g><rect x="16" y="76" width="48" height="4.5" rx="2.2" fill="rgba(126,240,178,.18)"/>'
                '<rect class="st-bar" x="16" y="76" width="48" height="4.5" rx="2.2" fill="#34d399"/></g>')
    if kind == "dots":
        return ('<g fill="#7ef0b2"><circle class="st-d1" cx="30" cy="76" r="2.6"/>'
                '<circle class="st-d2" cx="40" cy="76" r="2.6"/><circle class="st-d3" cx="50" cy="76" r="2.6"/></g>')
    if kind == "redring":
        return ('<circle class="st-redring" cx="40" cy="42" r="36" fill="none" stroke="#ef4444" stroke-width="2"/>')
    if kind == "bars":
        return ('<g stroke="#7ef0b2" stroke-width="2" stroke-linecap="round" fill="none" opacity=".9">'
                '<path class="st-w1" d="M62 46 Q66 53 62 60"/><path class="st-w2" d="M67 43 Q72 53 67 63"/></g>')
    if kind == "refresh":
        return ('<g class="st-q" fill="none" stroke="#7ef0b2" stroke-width="2.4" stroke-linecap="round">'
                '<path d="M64 20 A7 7 0 1 1 62 12"/><path d="M62 8 L62 12 L58 12" /></g>')
    return ""

# name, event, eyes, mouth, badge, fx, anim-class
STATES = [
    ("1. Привет", "Тот запустился", "arc", "smile", "check", "particles", "st-hop"),
    ("2. Дежурство", "ничего не происходит", "normal", "", "green", "", "st-float st-blink"),
    ("3. Слушаю", "ты позвал голосом", "wide", "", "green", "wave", "st-float"),
    ("4. Записал", "задача распознана", "normal", "smile", "check", "", "st-nod"),
    ("5. Думаю", "разбираю задачу", "scan", "flat", "spin", "", "st-float"),
    ("6. Передал агенту", "задача ушла claude/codex/kimi", "normal", "", "green", "brackets", "st-float"),
    ("7. Агент трудится", "агент выполняет задачу", "normal", "", "yellow", "bar", "st-float"),
    ("8. Сделано", "задача выполнена", "arc", "smile", "check", "particles", "st-hop"),
    ("9. Не вышло", "агент упал или ошибка", "sad", "sad", "red", "", "st-shake"),
    ("10. Пустить?", "ждёт твоего подтверждения", "normal", "", "yellow", "question", "st-sway"),
    ("11. Говорю", "озвучиваю ответ голосом", "normal", "talk", "green", "bars", "st-float"),
    ("12. Тревога", "сервер отвечает ошибкой", "wide", "o", "red", "redring", "st-alert"),
    ("13. Чисто", "стражник: проверка прошла", "normal", "smile", "shield", "", "st-float"),
    ("14. Угроза", "стражник: нашёл проблему", "wide", "", "shield_red", "redring", "st-alert"),
    ("15. Синхронизация", "свожусь с другими ИИ-агентами", "normal", "", "spin", "orbit", "st-float"),
    ("16. Качаю", "файл или модель скачивается", "normal", "", "ring", "", "st-float"),
    ("17. Печатаю", "собираю ответ", "normal", "flat", "green", "dots", "st-float"),
    ("18. Спит", "15 минут без дел", "closed", "", "green", "zzz", "st-sleep"),
    ("19. Хозяин тут", "ты сел за мак", "arc", "smile", "green", "particles", "st-hop2"),
    ("20. Пауза", "ты уводишь меня в тишину", "half", "", "green", "", "st-dip"),
]

DIALOGS = [
    ("1. Приветствие", "Артём, я на месте. Что ставим?"),
    ("2. Голос пойман", "Слушаю."),
    ("3. Задача принята", "Записал. Веду в работу."),
    ("4. Поставил агенту", "Ушла Кодексу. Вернусь с результатом."),
    ("5. Готово", "Сделано. Показать?"),
    ("6. Ошибка", "Облом: агент упал. Разобрать самому или перезапустить?"),
    ("7. Подтверждение", "Это сотрёт файлы. Точно пустить?"),
    ("8. Тревога", "Сервер дёргается. Проверяю. Стучать тебе?"),
    ("9. Доклад стражника", "Все агенты на связи, расхождений нет."),
    ("10. Сон", "Ухожу в сон. Ткни, если надо."),
]

CSS = '''<style>
.st-wrap{margin:14px 0}
.st-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:12px}
.stc{background:var(--card);border:1px solid var(--ln);border-radius:14px;padding:10px 10px 8px;text-align:center}
.stc-s{position:relative;height:118px;display:flex;align-items:flex-end;justify-content:center}
.stc svg{width:104px;height:109px;overflow:visible}
.stc-n{font:600 13px/1.3 -apple-system,system-ui,sans-serif;margin-top:7px}
.stc-e{font:12px/1.4 -apple-system,system-ui,sans-serif;color:var(--mut)}
.st-float{animation:stFloat 3.4s ease-in-out infinite}
.st-blink{animation:stBlink 4s ease-in-out infinite}
.st-hop{animation:stHop 1.4s cubic-bezier(.34,1.4,.64,1) infinite}
.st-hop2{animation:stHop2 1.6s cubic-bezier(.34,1.4,.64,1) infinite}
.st-nod{animation:stNod 1.6s ease-in-out infinite}
.st-shake{animation:stShake .5s ease-in-out 3;animation-iteration-count:infinite;animation-duration:.9s}
.st-sway{animation:stSway 2.2s ease-in-out infinite}
.st-alert{animation:stShake .6s linear infinite}
.st-sleep{animation:stFloat 5s ease-in-out infinite}
.st-dip{animation:stDip 4s ease-in-out infinite}
.st-eye{transform-box:fill-box;transform-origin:center}
.st-blink .st-eye{animation:stBlinkEye 4s ease-in-out infinite}
.st-scan{animation:stScan 2.4s ease-in-out infinite}
.st-talk{animation:stTalk .45s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.st-badge{animation:stPulse 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.st-flash{animation:stFlash .5s ease-in-out 2;transform-box:fill-box;transform-origin:center}
.st-spin{animation:stSpin 1.6s linear infinite;transform-box:fill-box;transform-origin:center}
.st-ring{animation:stRing 2.2s linear infinite}
.st-scan2{animation:stScan 2.4s ease-in-out infinite}
.st-w1{animation:stWave1 1.8s ease-out infinite}
.st-w2{animation:stWave2 1.8s ease-out infinite .25s}
.st-z1{animation:stZ 3s ease-in-out infinite}
.st-z2{animation:stZ 3s ease-in-out infinite 1.4s}
.st-q{animation:stQ 1.8s ease-in-out infinite}
.st-orbit{animation:stSpin 6s linear infinite;transform-box:view-box;transform-origin:40px 44px}
.st-p1{animation:stP 1.2s ease-out infinite}
.st-p2{animation:stP 1.2s ease-out infinite .2s}
.st-p3{animation:stP 1.2s ease-out infinite .4s}
.st-br{animation:stP 1.6s ease-in-out infinite}
.st-bar{animation:stBar 2.4s ease-in-out infinite}
.st-d1{animation:stDot 1.2s ease-in-out infinite}
.st-d2{animation:stDot 1.2s ease-in-out infinite .2s}
.st-d3{animation:stDot 1.2s ease-in-out infinite .4s}
.st-redring{animation:stRed 1.4s ease-out infinite;transform-box:fill-box;transform-origin:center}
.st-shake{animation:stShake .6s linear infinite}
@keyframes stFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes stBlinkEye{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
@keyframes stBlink{0%,100%{opacity:1}50%{opacity:.96}}
@keyframes stHop{0%,100%{transform:translateY(0)}30%{transform:translateY(-9px)}55%{transform:translateY(0)}70%{transform:translateY(-4px)}}
@keyframes stHop2{0%,100%{transform:translateY(0)}22%{transform:translateY(-8px)}40%{transform:translateY(0)}55%{transform:translateY(-5px)}72%{transform:translateY(0)}}
@keyframes stNod{0%,100%{transform:rotate(0)}30%{transform:rotate(5deg)}60%{transform:rotate(-3deg)}}
@keyframes stShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}75%{transform:translateX(2px)}}
@keyframes stSway{0%,100%{transform:rotate(0)}50%{transform:rotate(6deg)}}
@keyframes stDip{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(3px) scaleY(.94)}}
@keyframes stScan{0%,100%{transform:translateX(-2.5px)}50%{transform:translateX(2.5px)}}
@keyframes stTalk{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes stPulse{0%,100%{opacity:.85;transform:scale(1)}50%{opacity:1;transform:scale(1.15)}}
@keyframes stFlash{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}
@keyframes stSpin{to{transform:rotate(360deg)}}
@keyframes stRing{to{stroke-dashoffset:-38}}
@keyframes stWave1{0%{opacity:.9}100%{opacity:0;transform:translateX(-4px)}}
@keyframes stWave2{0%{opacity:.7}100%{opacity:0;transform:translateX(-6px)}}
@keyframes stZ{0%{opacity:0;transform:translateY(3px)}30%{opacity:1}100%{opacity:0;transform:translateY(-6px)}}
@keyframes stQ{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
@keyframes stP{0%{opacity:0;transform:translateY(0) scale(.5)}25%{opacity:1}100%{opacity:0;transform:translateY(-14px) scale(1.1)}}
@keyframes stBar{0%{width:10px}55%{width:48px}100%{width:10px;opacity:.4}}
@keyframes stDot{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes stRed{0%{opacity:.9;transform:scale(.92)}100%{opacity:0;transform:scale(1.12)}}
.dlg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.dlg{background:var(--card);border:1px solid var(--ln);border-radius:14px;padding:12px;text-align:center;display:flex;flex-direction:column;align-items:center}
.dlg-b{margin-bottom:8px}
.dlg-b{position:relative;display:inline-block;background:var(--card);border:1.5px solid #34d399;color:var(--tx);font:13.5px/1.45 -apple-system,system-ui,sans-serif;border-radius:14px;padding:9px 12px;max-width:100%;text-align:left}
.dlg-b:before{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-7px;border:8px solid transparent;border-top-color:#34d399;border-bottom:0}
.dlg svg{width:74px;height:78px;overflow:visible;margin-top:10px}
.dlg-n{font:12px/1.4 -apple-system,system-ui,sans-serif;color:var(--mut);margin-top:2px}
@media(prefers-reduced-motion:reduce){.stc svg *,.dlg svg *{animation:none!important}}
</style>'''

def bot(anim, e, m, b, f):
    return ('<svg viewBox="0 0 80 84" class="%s" role="img" aria-hidden="true">'
            '<ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/>'
            '<g class="st-fbody">' + BODY + eyes(e) + mouth(m) + badge(b) + fx(f) + '</g></svg>') % anim

parts = [DEFS, CSS]
parts.append('<h3>Живой каталог: 20 состояний</h3>')
parts.append('<div class="st-wrap"><div class="st-grid">')
for name, event, e, m, b, f, anim in STATES:
    parts.append('<div class="stc"><div class="stc-s">%s</div>'
                 '<div class="stc-n">%s</div><div class="stc-e">%s</div></div>' % (bot(anim, e, m, b, f), name, event))
parts.append('</div></div>')

parts.append('<h3>Диалоги Тота: 10 реплик на выбор</h3>')
parts.append('<div class="st-wrap"><div class="dlg-grid">')
for name, text in DIALOGS:
    parts.append('<div class="dlg"><div class="dlg-b">%s</div>%s<div class="dlg-n">%s</div></div>'
                 % (text, bot("st-float st-blink", "normal", "", "green", ""), name))
parts.append('</div></div>')

section = "\n".join(parts)

md = MD.read_text(encoding="utf8")
md = md.replace('<div id="test-block" style="background:#123456;color:#fff;padding:8px;border-radius:8px">ПРОВЕРКА HTML БЛОКА</div>\n', '')
start = md.find('<svg width="0"')
if start >= 0:
    md = md[:start].rstrip() + "\n"
md = md.rstrip() + "\n\n" + section + "\n"
MD.write_text(md, encoding="utf8")
print("вставлено: 20 состояний + 10 диалогов")
