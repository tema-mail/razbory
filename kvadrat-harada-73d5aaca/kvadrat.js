(() => {
const MOY = {goal:'Моя цель и срок: впиши сюда', ops:[
['Тело','↻ Спать 7–8 часов','↻ 8 000 шагов','↻ Белок в каждой еде','Силовая 3 раза в неделю','Растяжка 2 раза в неделю','Не есть за 3 часа до сна','Вес – раз в неделю','Анализы раз в полгода'],
['Дело','↻ Главная задача – до обеда','Одно направление на год','У проекта – понятный итог','Сделал трижды – в шаблон','Цифры раз в неделю','Сильный кейс раз в месяц','Отказ от проектов мимо цели','Новая проба раз в квартал'],
['Деньги','Знать доход и расход месяца','Подушка на 6 месяцев','Цена от пользы, не от часов','Предоплата в договоре','10 % дохода сразу отложить','Половина дохода – постоянные','Убрать лишние подписки','Пересмотр цен раз в год'],
['Команда','↻ Отдать одну задачу','У роли – один ответственный','Задача: итог, срок, критерий','Планёрка раз в неделю','Разговор с каждым раз в месяц','Инструкция на частую работу','Хвалить за конкретное','2 недели отпуска без меня'],
['Семья','↻ Ужин без телефона','↻ Спросить «как ты» и дослушать','Целый выходной вместе','Звонок близким раз в неделю','2 поездки в год вместе','Помнить важные даты','Общий план на год','Не нести работу домой'],
['Люди вокруг','Новый сильный знакомый в месяц','Отвечать в тот же день','Помочь без выгоды раз в неделю','Выступить раз в квартал','Рассказ о деле раз в неделю','Наставник или круг равных','Благодарить письменно','Меньше тех, кто тянет вниз'],
['Для себя','↻ 20 минут чтения','↻ Дневник 5 минут вечером','Час без экрана','Новое место раз в месяц','Хобби не ради денег','Один курс в год','День без работы','Список «хочу» раз в год'],
['Удача','↻ Здороваться первым','Держать слово в мелочах','Убирать за собой и чуть больше','Беречь вещи и технику','Уважать тех, от кого не завишу','Не ругать за глаза','Приходить на 5 минут раньше','Пробовать, где могут отказать']]};
const OTANI = {goal:'Первый выбор драфта у 8 клубов', ops:[
['Тело','Уход за телом','Пить добавки','Присед со штангой спереди 90 кг','Присед со штангой сзади 130 кг','Еда: вечером 7 чашек риса, утром 3','Подвижность','Выносливость','Гибкость'],
['Контроль подачи','Исправить постановку стопы','Укрепить корпус','Не терять ось','Убрать тревогу','Держать голову в порядке','Не раскрываться рано','Укрепить ноги','Ровная точка выпуска мяча'],
['Острота мяча','Подавать под углом','Бить по мячу сверху','Укрепить кисти','Не зажиматься','Вести движение ногами','Выпускать мяч впереди','Больше вращения','Подвижность'],
['Ментальность','Ясная цель','Без взлётов и падений','Голова холодная, сердце горячее','Стойкость в трудный момент','Не поддаваться обстановке','Не раскачивать себя','Жажда победы','Забота о товарищах'],
['Скорость 160 км/ч','Вращение вокруг оси','Укрепить ноги','Набрать вес','Укрепить корпус','Укрепить плечи','Подвижность','Броски по прямой','Больше подач'],
['Характер','Чуткость','Быть тем, кого любят','Планировать','Забота о людях','Благодарность','Вежливость','Быть тем, кому верят','Упорство'],
['Удача','Здороваться','Подбирать мусор','Убирать комнату','Беречь инвентарь','Уважать судей','Думать о хорошем','Быть тем, за кого болеют','Читать книги'],
['Разные подачи','Больше мячей на счёт','Довести форкбол','Острый слайдер','Медленный кёрвбол с падением','Решающая подача против левшей','То же движение, что у прямой','Из зоны страйка – мимо неё','Представлять глубину']]};
const KEY='kvadrat-harada-v1', POS=[0,1,2,3,5,6,7,8]; // места опор в сетке 3×3, 4 – центр
const copy=o=>JSON.parse(JSON.stringify(o));
let moy; try{moy=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!moy||!moy.ops||moy.ops.length!==8) moy=copy(MOY);
let mode='moy', act=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(moy))}catch(e){}};
const st=document.createElement('style');
st.textContent=`
#kvadrat{--g:#b5472f;--o:#2f5d50;--os:#e3ede9;width:min(1240px,calc(100vw - 32px));margin:22px 0;position:relative;left:50%;transform:translateX(-50%)}
html[data-theme=dark] #kvadrat{--g:#c0553c;--o:#3d7a69;--os:#22332e}
.kp{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.kp button{font:600 15px/1.2 inherit;font-family:inherit;min-height:44px;padding:8px 14px;border-radius:10px;border:1px solid var(--ln);background:var(--card);color:var(--tx);cursor:pointer}
.kp button[aria-pressed=true]{border:2px solid var(--o)!important}
.kg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.kb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr;gap:3px;border-radius:12px;padding:3px;background:var(--ln)}
.kb.sel{outline:3px solid var(--o)}
.kc{min-width:0;min-height:78px;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px;font-size:13px;line-height:1.25;background:var(--card);border-radius:8px;overflow-wrap:break-word;hyphens:auto}
.kc.op{background:var(--o);color:#fff;font-weight:700;font-size:15px}
.kc.ol{background:var(--os);color:var(--tx);font-weight:700;font-size:15px;cursor:pointer}
.kc.gl{background:var(--g);color:#fff;font-weight:700;font-size:15px}
.kc[contenteditable]{cursor:text}.kc:focus{outline:3px solid var(--ac);outline-offset:-1px}
.kh{color:var(--mut);font-size:14px;margin:0 0 10px}
@media(max-width:820px){.kg{grid-template-columns:1fr}.kb{display:none}.kb.c{display:grid;order:-2}.kb.sel{display:grid;order:-1;outline:0}
.kc{min-height:88px;font-size:14px}.kc.op,.kc.ol,.kc.gl{font-size:14px;padding:4px 2px}.kc.ol.on{box-shadow:inset 0 0 0 3px var(--o)}}
@media print{.kp,.kh,.kt{display:none}.kb{display:grid!important}}`;
document.head.append(st);
const root=document.getElementById('kvadrat');
const el=(c,t)=>{const e=document.createElement('div');e.className='kc '+c;e.textContent=t;return e};
const edit=(e,set,label)=>{ if(mode!=='moy')return e; e.contentEditable='true';e.setAttribute('role','textbox');e.setAttribute('aria-label',label);e.spellcheck=false;
 e.oninput=()=>{set(e.textContent.trim());save()};
 e.onpaste=ev=>{ev.preventDefault();document.execCommand('insertText',false,(ev.clipboardData.getData('text')||'').replace(/\s+/g,' '))};
 e.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();e.blur()}};return e};
function draw(){
 const d=mode==='moy'?moy:OTANI; root.textContent='';
 const p=document.createElement('div');p.className='kp';
 const b=(t,f,on)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.onclick=()=>f(x);if(on!==undefined)x.setAttribute('aria-pressed',on);p.append(x)};
 b('Мой квадрат',()=>{mode='moy';draw()},mode==='moy'); b('Пример Отани',()=>{mode='otani';draw()},mode==='otani');
 if(mode==='moy'){
  b('Скопировать текстом',async x=>{const t='Цель: '+moy.goal+'\n\n'+moy.ops.map((o,i)=>(i+1)+'. '+o[0]+'\n'+o.slice(1).map(a=>'- '+a).join('\n')).join('\n\n');
   let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){ok=false}
   x.textContent=ok?'Скопировано':'Не вышло, выдели вручную';setTimeout(()=>x.textContent='Скопировать текстом',2000)});
  b('Очистить действия',()=>{if(confirm('Стереть все 64 действия? Цель и опоры останутся.')){moy.ops=moy.ops.map(o=>[o[0],...Array(8).fill('')]);save();draw()}});
  b('Вернуть черновик',()=>{if(confirm('Вернуть мой черновик? Твои правки сотрутся.')){moy=copy(MOY);save();draw()}});
 }
 const h=document.createElement('p');h.className='kh';h.textContent=mode==='moy'?'Нажми на клетку и пиши. На телефоне нажми на опору вокруг цели, ниже откроются её 8 действий.':'Квадрат, который Отани составил школьником. На телефоне нажми на опору, ниже откроются её 8 действий.';
 const g=document.createElement('div');g.className='kg';
 for(let q=0;q<9;q++){
  const k=document.createElement('div');k.className='kb';
  if(q===4){k.classList.add('c');for(let c=0;c<9;c++){
    if(c===4){k.append(edit(el('gl',d.goal),v=>moy.goal=v,'Главная цель'));continue}
    const i=POS.indexOf(c),e=el('ol'+(i===act?' on':''),d.ops[i][0]);e.dataset.i=i;e.tabIndex=0;e.setAttribute('role','button');
    e.onclick=()=>pick(i);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pick(i)}};k.append(e)}}
  else{const i=POS.indexOf(q),o=d.ops[i];k.dataset.b=i;if(i===act)k.classList.add('sel');
   for(let c=0;c<9;c++){
    if(c===4){k.append(edit(el('op',o[0]),v=>{o[0]=v;root.querySelector('.ol[data-i="'+i+'"]').textContent=v},'Опора '+(i+1)));continue}
    const n=POS.indexOf(c)+1;k.append(edit(el('',o[n]),v=>o[n]=v,'Действие '+n))}}
  g.append(k)}
 root.append(p,h,g)}
function pick(i){act=i;root.querySelectorAll('.kb').forEach(k=>k.classList.toggle('sel',k.dataset.b===String(i)));root.querySelectorAll('.ol').forEach(e=>e.classList.toggle('on',e.dataset.i===String(i)))}
draw();
// самопроверка: 8 опор по 8 действий, привычек не больше 10
for(const s of [MOY,OTANI]) if(s.ops.length!==8||s.ops.some(o=>o.length!==9)) console.error('квадрат неполный');
if(MOY.ops.flat().filter(x=>x.startsWith('↻')).length>10) console.error('привычек больше 10');
})();
