# Тот на рабочем столе – шаг 1: визуал

Сделал живого бота-помощника на рабочий стол – теперь его зовут Тот: парит, моргает, следит глазами за курсором, радуется клику. Функций пока нет, как ты и просил – чисто визуал, чтобы посмотреть, как он будет выглядеть у тебя на столе.

![Бот в покое](pokoy.webp)

## Вторая итерация по твоему слову

- Размер: втрое мельче (окно 260×240 → 92×96), теперь это компактный «питомец» в углу, не плакат.
- Вид: как иконка субагентов в ZCode – скруглённый квадрат с двумя глазами-каплями и точкой «на связи» (галочку убрал, она была только на примере).
- Цвет: тёмно-зелёный градиент по твоей просьбе, глаза и бейдж светятся.
- Управление: перетаскивание без прилипания (тянется после сдвига), свойства по двойному клику – размер и цвет на выбор.

## Почему так

- Готовых анимаций ботов внутри ZCode нет – там всё рисуется кодом (framer-motion + SVG). Поэтому бот нарисован кодом в том же духе, что и интерфейсные иконки.
- Оболочка – Electron: прозрачное окно без рамки, всегда поверх всех окон, иконки в доке нет. Вне бота окно клик-сквозь: мышью работаешь как обычно, бот не мешает. Курсор рядом – бот ловит клики.
- Живёт в `~/Sites/bot-na-stole/`, запускается скриптом `start.sh` (или `npx electron .` в папке проекта).

## Что он умеет уже сейчас (всё визуальное)

- Парение над тенью, тень дышит в такт; случайное моргание, иногда двойное.
- Глаза следят за курсором по всему экрану; если курсора давно нет – сам озирается.
- Клик по боту – радость: подскок, глаза-дуги, улыбка, вспышка бейджа, частицы.
- Не прилипает к курсору: тянется только после реального сдвига мыши, в любое место стола. ПКМ – меню: спрятать, показать, выход.
- Двойной клик – панель свойств: открывает и сворачивает её (размер S/M/L, три цвета: тёмно-зелёный, индиго, графит).

![Панель свойств](panely.webp)

![Реакция на клик](reakciya.webp)

## Что проверено

- Electron-бинарник падал при докачке – скачал curl'ом с проверкой SHA256, теперь собирается наверняка.
- Снимки окна через capturePage: покой и реакция отрисованы верно, геометрия по координатам ровная.
- Живой запуск на твоём столе: окно появляется в правом нижнем углу, поверх окон. Первое ОК в диалоге macOS – файрвол, дальше не спрашивает.

## Поставить и отключить – как обычное приложение

- Бот собран в `Bot.app` с собственной иконкой (тёмная плашка, зелёный бот) и установлен в `/Applications` – его видно в доке, как на твоём скрине.
- Поставить: клик по иконке в доке или Launchpad – бот появляется в углу стола. Отключить: ПКМ по иконке в доке → «Завершить», либо ПКМ по самому боту → Выход.
- Иконка собирается из самого бота: SVG → рендер → плашка → icns, при смене дизайна пересобирается одной командой.

![Иконка в стиле бота](ikonka.webp)

## Нужно от тебя

- Посмотри иконку в доке – она из самого бота, при желании подправлю.
- Придумай имя – оно понадобится в коде маршрутов задач.
- Дай «да» на шаг 4 (голос) и реши по Kimi Code CLI.

## Как бот станет пультом задач – план (изучено, ждёт твоего «да»)

Вывод: всё нужное уже существует – писать с нуля почти нечего. Голос берём из whisper.cpp, маршруты задач – через готовые CLI, канал «питомец ↔ агент» уже обкатан Громом.

### Техника: цепочка от голоса до задачи

```
Микрофон → whisper.cpp (Metal, локально) → текст задачи
   → маршрутизатор в боте:
      · claude -p (папка проекта) – задачи по проектам/агентам ZCode
      · codex exec – Codex
      · kimi (Kimi Code CLI) – Kimi
      · инбокс Штаба (inbox.md) – просто записать без запуска
      · ssh → очередь Грома на VPS – опция
   → очередь с статусами → бот показывает результат
```

- Распознавание: [whisper.cpp](https://github.com/ggerganov/whisper.cpp) (MIT) – модель `large-v3-turbo` в сжатии q5_0 (~574 МБ), работает на GPU мака через Metal, быстрее реального времени. Для русского turbo критичен: small-класс галлюцинирует, turbo держит ~95% точности big-модели при 8× скорости.
- Озвучка ответов: Piper с русским голосом Dmitri уже стоит в системе (им голосуют артефакты) – бот заговорит без новых затрат.
- Все три исполнителя CLI-управляемы: `claude` и `codex` уже в системе, [Kimi Code CLI](https://github.com/MoonshotAI/kimi-code) (MIT) ставится одной командой npm – нужен твой ключ от Kimi.
- Перебивание, VAD, «не слышит сам себя» – в [Open-LLM-VTuber](https://github.com/Open-LLM-VTuber/Open-LLM-VTuber) (MIT) это решено; берём паттерны, не тянем их Python-сервер – наш стек компактнее.
- Канал «настольный питомец ↔ бот-агент» уже обкатан Громом (state + очередь через ssh) – при желании бот сможет ставить задачи и ему.

### Безопасность

- Задача перед запуском показывается текстом: «Пустить / Отмена» – голос не выполняет ничего молча.
- Деструктивное и платное – всегда через подтверждение; боевой сервер не трогается вовсе.

### Визуал: как это будет выглядеть

- Вызов голоса: клик-молния по боту или хоткей – вокруг бота волна, глаза шире, бейдж пульсирует: «слушаю».
- Пока работаешь: бот «думает» – глаза бегают, над ним пузырь со статусом.
- Результат: пузырь с текстом «Записал: … → Поставил в Codex ✓», бейдж вспыхивает.
- В панели свойств (двойной клик) появится вкладка «Задачи»: последние 5, статус, повтор/отмена.

### Шаги внедрения

1. Шаг 4: микрофон + whisper.cpp – бот понимает речь и показывает распознанное в пузыре (проверка на твоём голосе).
2. Шаг 5: маршрутизатор + очередь + подтверждения – задача реально уходит claude/codex, статус в пузыре.
3. Шаг 6: маршрут Kimi (после установки CLI) и голосовые ответы Piper.

## Шаг 5 сделан: голос работает

Клик по Тоту – он слушает (глаза шире, волна). Второй клик – стоп: запись идёт в whisper.cpp на GPU мака, текст задачи появляется в панели. Кнопки «▶ Пустить / ✕ Отмена» – ничего молча не выполняется. «Пустить» – задача уходит агенту через claude -p, статус в пузыре, журнал задач ведётся в проекте.

Проверено на русской речи (сэмпл Милены): «Проверь позиции сайта TEYES Sibir в Яндексе и пришли отчёт» – распознано почти дословно за 14 секунд на GPU.

Нюанс маршрута: CLI для ZCode в системе пока нет, поэтому задачи идут Claude-агенту (как это делает Гром) – как только появится zcode CLI, добавлю маршрут «мне в чат».

Первое включение микрофона: macOS спросит разрешение для Тота – нажми «Разрешить».

## Что раскрыть

- Автозапуск при входе в систему и сборка в .app, чтобы не запускать скриптом.
- Готов ли ставить Kimi Code CLI и логиниться ключом – нужен для маршрута Kimi.
- Приоритет маршрутов: что чаще – задачи агентам или записи в инбокс.

<svg width="0" height="0" style="position:absolute"><defs>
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
</defs></svg>
<style>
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
</style>
<h3>Живой каталог: 20 состояний</h3>
<div class="st-wrap"><div class="st-grid">
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-hop" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g stroke="#d9fbe8" stroke-width="3.5" stroke-linecap="round" fill="none" filter="url(#stGlow)"><path d="M21 41 Q28 30 35 41"/><path d="M45 41 Q52 30 59 41"/></g><path d="M34 51 Q40 57 46 51" fill="none" stroke="#d9fbe8" stroke-width="3" stroke-linecap="round"/><circle class="st-flash" cx="62" cy="12" r="6.5" fill="#34d399"/><path d="M59.4 12 L61.2 13.8 L64.8 10.2" fill="none" stroke="#062e1c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><g><circle class="st-p1" cx="40" cy="30" r="2.6" fill="#7ef0b2"/><circle class="st-p2" cx="52" cy="26" r="2.2" fill="#a78bfa"/><circle class="st-p3" cx="28" cy="26" r="2.2" fill="#fff"/></g></g></svg></div><div class="stc-n">1. Привет</div><div class="stc-e">Тот запустился</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg></div><div class="stc-n">2. Дежурство</div><div class="stc-e">ничего не происходит</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="7.5" ry="11" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="7.5" ry="11" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/><g fill="none" stroke="#7ef0b2" stroke-width="1.6" stroke-linecap="round" opacity=".8"><path class="st-w1" d="M16 30 Q13 40 16 50"/><path class="st-w2" d="M12 27 Q8 40 12 53"/></g></g></svg></div><div class="stc-n">3. Слушаю</div><div class="stc-e">ты позвал голосом</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-nod" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><path d="M34 51 Q40 57 46 51" fill="none" stroke="#d9fbe8" stroke-width="3" stroke-linecap="round"/><circle class="st-flash" cx="62" cy="12" r="6.5" fill="#34d399"/><path d="M59.4 12 L61.2 13.8 L64.8 10.2" fill="none" stroke="#062e1c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg></div><div class="stc-n">4. Записал</div><div class="stc-e">задача распознана</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)" class="st-scan"><ellipse cx="28" cy="38" rx="6" ry="10" fill="#f0fff6"/><ellipse cx="52" cy="38" rx="6" ry="10" fill="#f0fff6"/></g><path d="M34 53 L46 53" fill="none" stroke="rgba(217,251,232,.7)" stroke-width="3" stroke-linecap="round"/><circle class="st-spin" cx="62" cy="12" r="6" fill="none" stroke="#34d399" stroke-width="2.5" stroke-dasharray="14 12" stroke-linecap="round"/></g></svg></div><div class="stc-n">5. Думаю</div><div class="stc-e">разбираю задачу</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/><g class="st-br"><text x="40" y="56" text-anchor="middle" font-size="13" font-weight="800" fill="#d9fbe8" font-family="monospace">&lt;/&gt;</text></g></g></svg></div><div class="stc-n">6. Передал агенту</div><div class="stc-e">задача ушла claude/codex/kimi</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#fbbf24" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/><g><rect x="16" y="76" width="48" height="4.5" rx="2.2" fill="rgba(126,240,178,.18)"/><rect class="st-bar" x="16" y="76" width="48" height="4.5" rx="2.2" fill="#34d399"/></g></g></svg></div><div class="stc-n">7. Агент трудится</div><div class="stc-e">агент выполняет задачу</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-hop" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g stroke="#d9fbe8" stroke-width="3.5" stroke-linecap="round" fill="none" filter="url(#stGlow)"><path d="M21 41 Q28 30 35 41"/><path d="M45 41 Q52 30 59 41"/></g><path d="M34 51 Q40 57 46 51" fill="none" stroke="#d9fbe8" stroke-width="3" stroke-linecap="round"/><circle class="st-flash" cx="62" cy="12" r="6.5" fill="#34d399"/><path d="M59.4 12 L61.2 13.8 L64.8 10.2" fill="none" stroke="#062e1c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><g><circle class="st-p1" cx="40" cy="30" r="2.6" fill="#7ef0b2"/><circle class="st-p2" cx="52" cy="26" r="2.2" fill="#a78bfa"/><circle class="st-p3" cx="28" cy="26" r="2.2" fill="#fff"/></g></g></svg></div><div class="stc-n">8. Сделано</div><div class="stc-e">задача выполнена</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-shake" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g stroke="#d9fbe8" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M22 36 Q28 42 34 36"/><path d="M46 36 Q52 42 58 36"/></g><path d="M34 56 Q40 50 46 56" fill="none" stroke="rgba(217,251,232,.7)" stroke-width="3" stroke-linecap="round"/><circle class="st-badge" cx="62" cy="12" r="5" fill="#ef4444" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg></div><div class="stc-n">9. Не вышло</div><div class="stc-e">агент упал или ошибка</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-sway" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#fbbf24" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/><g class="st-q"><circle cx="66" cy="22" r="7.5" fill="#fbbf24" stroke="rgba(10,30,20,.8)" stroke-width="1.3"/><text x="66" y="26.4" text-anchor="middle" font-size="9.5" font-weight="700" fill="#06281a">?</text></g></g></svg></div><div class="stc-n">10. Пустить?</div><div class="stc-e">ждёт твоего подтверждения</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><ellipse class="st-talk" cx="40" cy="53" rx="6" ry="4" fill="#0e3a24" stroke="#d9fbe8" stroke-width="2"/><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/><g stroke="#7ef0b2" stroke-width="2" stroke-linecap="round" fill="none" opacity=".9"><path class="st-w1" d="M62 46 Q66 53 62 60"/><path class="st-w2" d="M67 43 Q72 53 67 63"/></g></g></svg></div><div class="stc-n">11. Говорю</div><div class="stc-e">озвучиваю ответ голосом</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-alert" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="7.5" ry="11" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="7.5" ry="11" fill="#f0fff6"/></g><ellipse cx="40" cy="53" rx="4.5" ry="5.5" fill="#0e3a24" stroke="#d9fbe8" stroke-width="2"/><circle class="st-badge" cx="62" cy="12" r="5" fill="#ef4444" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/><circle class="st-redring" cx="40" cy="42" r="36" fill="none" stroke="#ef4444" stroke-width="2"/></g></svg></div><div class="stc-n">12. Тревога</div><div class="stc-e">сервер отвечает ошибкой</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><path d="M34 51 Q40 57 46 51" fill="none" stroke="#d9fbe8" stroke-width="3" stroke-linecap="round"/><path class="st-flash" d="M57 8 L62 5 L67 8 L67 13 Q62 18 57 13 Z" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.3"/><path d="M59.6 11 L61.2 12.6 L64.6 9" fill="none" stroke="#062e1c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g></svg></div><div class="stc-n">13. Чисто</div><div class="stc-e">стражник: проверка прошла</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-alert" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="7.5" ry="11" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="7.5" ry="11" fill="#f0fff6"/></g><path class="st-shake" d="M57 8 L62 5 L67 8 L67 13 Q62 18 57 13 Z" fill="#ef4444" stroke="rgba(10,30,20,.8)" stroke-width="1.3"/><path d="M59.8 9.4 L64.2 13.4 M64.2 9.4 L59.8 13.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle class="st-redring" cx="40" cy="42" r="36" fill="none" stroke="#ef4444" stroke-width="2"/></g></svg></div><div class="stc-n">14. Угроза</div><div class="stc-e">стражник: нашёл проблему</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-spin" cx="62" cy="12" r="6" fill="none" stroke="#34d399" stroke-width="2.5" stroke-dasharray="14 12" stroke-linecap="round"/><g class="st-orbit"><circle cx="40" cy="44" r="34" fill="none" stroke="rgba(126,240,178,.3)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="74" cy="44" r="3" fill="#7ef0b2"/><circle cx="6" cy="44" r="3" fill="#7ef0b2" opacity=".7"/></g></g></svg></div><div class="stc-n">15. Синхронизация</div><div class="stc-e">свожусь с другими ИИ-агентами</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-ring" cx="62" cy="12" r="6" fill="none" stroke="#7ef0b2" stroke-width="2.5" stroke-dasharray="28 10" stroke-linecap="round" transform="rotate(-90 62 12)"/></g></svg></div><div class="stc-n">16. Качаю</div><div class="stc-e">файл или модель скачивается</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-float" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><path d="M34 53 L46 53" fill="none" stroke="rgba(217,251,232,.7)" stroke-width="3" stroke-linecap="round"/><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/><g fill="#7ef0b2"><circle class="st-d1" cx="30" cy="76" r="2.6"/><circle class="st-d2" cx="40" cy="76" r="2.6"/><circle class="st-d3" cx="50" cy="76" r="2.6"/></g></g></svg></div><div class="stc-n">17. Печатаю</div><div class="stc-e">собираю ответ</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-sleep" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g stroke="#d9fbe8" stroke-width="3" stroke-linecap="round" fill="none"><path d="M22 40 L34 40"/><path d="M46 40 L58 40"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/><g fill="none" stroke="rgba(160,220,190,.8)" stroke-width="2" stroke-linecap="round"><path class="st-z1" d="M66 26 L73 26 L66 33 L73 33"/><path class="st-z2" d="M70 16 L76 16 L70 22 L76 22"/></g></g></svg></div><div class="stc-n">18. Спит</div><div class="stc-e">15 минут без дел</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-hop2" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g stroke="#d9fbe8" stroke-width="3.5" stroke-linecap="round" fill="none" filter="url(#stGlow)"><path d="M21 41 Q28 30 35 41"/><path d="M45 41 Q52 30 59 41"/></g><path d="M34 51 Q40 57 46 51" fill="none" stroke="#d9fbe8" stroke-width="3" stroke-linecap="round"/><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/><g><circle class="st-p1" cx="40" cy="30" r="2.6" fill="#7ef0b2"/><circle class="st-p2" cx="52" cy="26" r="2.2" fill="#a78bfa"/><circle class="st-p3" cx="28" cy="26" r="2.2" fill="#fff"/></g></g></svg></div><div class="stc-n">19. Хозяин тут</div><div class="stc-e">ты сел за мак</div></div>
<div class="stc"><div class="stc-s"><svg viewBox="0 0 80 84" class="st-dip" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse cx="28" cy="40" rx="6" ry="6.5" fill="#f0fff6"/><ellipse cx="52" cy="40" rx="6" ry="6.5" fill="#f0fff6"/></g><rect x="19" y="34" width="20" height="14" fill="#0e3a24"/><rect x="41" y="34" width="20" height="14" fill="#0e3a24"/><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg></div><div class="stc-n">20. Пауза</div><div class="stc-e">ты уводишь меня в тишину</div></div>
</div></div>
<h3>Диалоги Тота: 10 реплик на выбор</h3>
<div class="st-wrap"><div class="dlg-grid">
<div class="dlg"><div class="dlg-b">Артём, я на месте. Что ставим?</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">1. Приветствие</div></div>
<div class="dlg"><div class="dlg-b">Слушаю.</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">2. Голос пойман</div></div>
<div class="dlg"><div class="dlg-b">Записал. Веду в работу.</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">3. Задача принята</div></div>
<div class="dlg"><div class="dlg-b">Ушла Кодексу. Вернусь с результатом.</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">4. Поставил агенту</div></div>
<div class="dlg"><div class="dlg-b">Сделано. Показать?</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">5. Готово</div></div>
<div class="dlg"><div class="dlg-b">Облом: агент упал. Разобрать самому или перезапустить?</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">6. Ошибка</div></div>
<div class="dlg"><div class="dlg-b">Это сотрёт файлы. Точно пустить?</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">7. Подтверждение</div></div>
<div class="dlg"><div class="dlg-b">Сервер дёргается. Проверяю. Стучать тебе?</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">8. Тревога</div></div>
<div class="dlg"><div class="dlg-b">Все агенты на связи, расхождений нет.</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">9. Доклад стражника</div></div>
<div class="dlg"><div class="dlg-b">Ухожу в сон. Ткни, если надо.</div><svg viewBox="0 0 80 84" class="st-float st-blink" role="img" aria-hidden="true"><ellipse cx="40" cy="78" rx="24" ry="4.5" fill="url(#shGrad)"/><g class="st-fbody"><rect x="8" y="8" width="64" height="60" rx="20" fill="url(#bGrad)" stroke="rgba(150,255,190,.25)" stroke-width="1.2"/><ellipse cx="26" cy="18" rx="16" ry="6" fill="rgba(255,255,255,.09)"/><g filter="url(#stGlow)"><ellipse class="st-eye" cx="28" cy="38" rx="6.5" ry="9" fill="#f0fff6"/><ellipse class="st-eye" cx="52" cy="38" rx="6.5" ry="9" fill="#f0fff6"/></g><circle class="st-badge" cx="62" cy="12" r="5" fill="#34d399" stroke="rgba(10,30,20,.8)" stroke-width="1.5"/></g></svg><div class="dlg-n">10. Сон</div></div>
</div></div>
