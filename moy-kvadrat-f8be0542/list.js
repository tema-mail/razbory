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
const KEY='moy-kvadrat-v1', OLD='kvadrat-harada-v1', POS=[0,1,2,3,5,6,7,8]; // места опор в сетке 3×3, 4 – центр
const str=(v,n)=>String(v??'').replace(/\s+/g,' ').slice(0,n);
// любой вход (память, ссылка, черновик) приводим к одному виду
const norm=o=>({g:str(o?.g,300),s:str(o?.s,60),o:Array.from({length:8},(_,i)=>({n:str(o?.o?.[i]?.n,80),a:Array.from({length:8},(_,j)=>({t:str(o?.o?.[i]?.a?.[j]?.t,200),d:o?.o?.[i]?.a?.[j]?.d?1:0}))}))});
const izStaroy=x=>norm({g:x.goal===MOY.goal?'':x.goal,o:x.ops.map(r=>({n:r[0],a:r.slice(1).map(t=>({t:t.replace(/^↻\s*/,''),d:/^↻/.test(t)}))}))});
const pusto=x=>!x.g&&!x.s&&x.o.every(r=>!r.n&&r.a.every(a=>!a.t));
let D=norm(), act=0, memo=true;
try{D=norm(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const root=document.getElementById('kvadrat');
const st=document.createElement('style');
st.textContent=`
#kvadrat{--g:#b5472f;--o:#2f5d50;--os:#e3ede9;width:min(1240px,calc(100vw - 32px));margin:16px 0;position:relative;left:50%;transform:translateX(-50%)}
html[data-theme=dark] #kvadrat{--g:#c0553c;--o:#3d7a69;--os:#22332e}
.kz{display:grid;grid-template-columns:1fr 260px;gap:10px;margin:0 0 12px}
.kz label{font-size:14px;color:var(--mut)}
.kz textarea,.kz input{display:block;width:100%;margin-top:4px;font-family:inherit;font-size:18px;font-weight:600;line-height:1.35;padding:11px 12px;border:2px solid var(--g)!important;border-radius:10px;background:var(--card);color:var(--tx);resize:none;height:52px}
.kp{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}
.kp button{font-family:inherit;font-size:15px;font-weight:600;line-height:1.2;min-height:44px;padding:8px 14px;border-radius:10px;border:1px solid var(--ln);background:var(--card);color:var(--tx);cursor:pointer}
.ks{font-size:14px;color:var(--mut);margin:0 0 10px;min-height:21px}.ks b{color:var(--tx)}.ks .mn{color:var(--g);font-weight:700}
.kg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.kb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:minmax(84px,auto);gap:3px;border-radius:12px;padding:3px;background:var(--ln)}
.kc{position:relative;min-width:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px;font-size:14px;line-height:1.25;background:var(--card);border-radius:8px;overflow-wrap:anywhere;cursor:text}
.kc>div{width:100%;min-height:1.25em;outline:0}
.kc>div:empty::before{content:attr(data-p);color:var(--mut);opacity:.75;font-weight:400}
.kc:focus-within{outline:3px solid var(--ac);outline-offset:-1px;z-index:1}
.kc.ac{padding:8px 6px 24px}
.kc.op,.kc.gl{color:#fff;font-weight:700;font-size:15px}.kc.op{background:var(--o)}.kc.gl{background:var(--g);cursor:pointer}
.kc.op>div:empty::before{color:#fff;opacity:.85}
.kc.ol{background:var(--os);color:var(--tx);font-weight:700;font-size:15px;cursor:pointer}.kc.ol.no{color:var(--mut);font-weight:400}
#kvadrat .kd{position:absolute;right:0;bottom:0;width:32px;height:26px;padding:0;border:0;background:transparent!important;color:var(--mut)!important;font-size:16px;line-height:1;cursor:pointer;opacity:.55}
#kvadrat .kd[aria-pressed=true]{opacity:1;color:#fff!important;background:var(--o)!important;border-radius:8px 0 8px 0}
.kn{font-size:12px;font-weight:400;color:var(--mut);position:absolute;right:6px;bottom:3px}
@media(max-width:820px){.kz{grid-template-columns:1fr}
.kg{grid-template-columns:minmax(0,1fr)}.kb{display:none}.kb.c{display:grid;order:-2}.kb.sel{display:grid;order:-1;grid-template-columns:minmax(0,1fr);grid-auto-rows:auto}
.kb.c .kc{font-size:14px;padding:4px 3px 14px}.kc.ol.on{box-shadow:inset 0 0 0 3px var(--o)}
.kb.sel .kc{font-size:16px;min-height:52px}.kb.sel .op{order:-1;font-size:18px}
.kb.sel .ac{text-align:left;padding:10px 54px 10px 12px}#kvadrat .kb.sel .kd{width:46px;height:100%;font-size:20px}#kvadrat .kb.sel .kd[aria-pressed=true]{border-radius:0 8px 8px 0}}`;
document.head.append(st);
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const say=t=>{const m=root.querySelector('.km');m.textContent=t;clearTimeout(say.t);say.t=setTimeout(()=>m.textContent='',6000)};
function save(){try{localStorage.setItem(KEY,JSON.stringify(D));memo=true}catch(e){memo=false} info()}
function info(){
 const all=D.o.flatMap(r=>r.a), n=all.filter(a=>a.t).length, d=all.filter(a=>a.t&&a.d).length, s=root.querySelector('.kr'); s.textContent='';
 s.append('Опоры: ',mk('b','',D.o.filter(r=>r.n).length+' из 8'),' · Действия: ',mk('b','',n+' из 64'),' · Каждый день: ',mk('b',d>10?'mn':'',d+' из 10'));
 if(d>10)s.append(mk('span','mn',' – многовато, оставь 10'));
 if(!memo)s.append(mk('span','mn',' · Браузер не даёт сохранять: скопируй текст, прежде чем закрыть'));
 root.querySelector('.gl').firstChild.textContent=D.g||'Цель';
 root.querySelectorAll('.ol').forEach(e=>{const r=D.o[e.dataset.i];e.firstChild.textContent=r.n||'Опора '+(+e.dataset.i+1);e.classList.toggle('no',!r.n);e.lastChild.textContent=r.a.filter(a=>a.t).length+'/8'});
}
function field(cls,val,ph,max,set){
 const c=mk('div','kc '+cls),e=mk('div','',val);e.contentEditable='true';e.spellcheck=true;e.dataset.p=ph;e.setAttribute('role','textbox');e.setAttribute('aria-label',ph);e.enterKeyHint='next';
 e.oninput=()=>{const t=str(e.textContent,max).trim();if(!t)e.textContent='';set(t);save()};
 e.onpaste=ev=>{ev.preventDefault();document.execCommand('insertText',false,str(ev.clipboardData.getData('text'),max))};
 e.onkeydown=ev=>{if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();const f=[...e.closest('.kb').querySelectorAll('[contenteditable]')];
   // порядок: сначала имя опоры, потом действия 1–8
   const op=f.find(x=>x.parentNode.classList.contains('op')),q=[op,...f.filter(x=>x!==op)],nx=q[q.indexOf(e)+1];nx?nx.focus():e.blur()}};
 c.onclick=ev=>{if(ev.target===c)e.focus()};c.append(e);return c}
function pick(i,go){act=i;root.querySelectorAll('.kb').forEach(k=>k.classList.toggle('sel',k.dataset.b===String(i)));root.querySelectorAll('.ol').forEach(e=>e.classList.toggle('on',e.dataset.i===String(i)));
 if(go){const k=root.querySelector('.kb.sel');k.scrollIntoView({block:'nearest',behavior:'smooth'});if(!D.o[i].n)k.querySelector('.op>div').focus({preventScroll:true})}}
const key=(e,f)=>{e.tabIndex=0;e.setAttribute('role','button');e.onclick=f;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();f()}}};
function draw(){
 root.textContent='';
 const z=mk('div','kz'),l1=mk('label','','Моя цель'),t=mk('textarea'),l2=mk('label','','Срок'),s=mk('input');
 t.value=D.g;t.maxLength=300;t.placeholder='Чего хочу добиться';s.value=D.s;s.maxLength=60;s.placeholder='31.12.2027';
 const fit=()=>{t.style.height='52px';t.style.height=Math.max(52,t.scrollHeight+4)+'px'};
 t.oninput=()=>{D.g=str(t.value,300).trim();fit();save()};s.oninput=()=>{D.s=str(s.value,60).trim();save()};
 l1.append(t);l2.append(s);z.append(l1,l2);
 const g=mk('div','kg');
 for(let q=0;q<9;q++){const k=mk('div','kb');
  if(q===4){k.classList.add('c');for(let c=0;c<9;c++){const e=mk('div','kc '+(c===4?'gl':'ol'));e.append(mk('span'));
    if(c===4)key(e,()=>t.focus());else{const i=POS.indexOf(c);e.dataset.i=i;e.append(mk('span','kn'));key(e,()=>pick(i,true))}k.append(e)}}
  else{const i=POS.indexOf(q),r=D.o[i];k.dataset.b=i;
   for(let c=0;c<9;c++){if(c===4){k.append(field('op',r.n,'Опора '+(i+1),80,v=>r.n=v));continue}
    const a=r.a[POS.indexOf(c)],e=field('ac',a.t,'Действие '+(POS.indexOf(c)+1),200,v=>a.t=v),b=mk('button','kd','↻');
    b.type='button';b.title='Делаю каждый день';b.setAttribute('aria-label','Делаю каждый день');b.setAttribute('aria-pressed',!!a.d);
    b.onclick=()=>{a.d=a.d?0:1;b.setAttribute('aria-pressed',!!a.d);save()};e.append(b);k.append(e)}}
  g.append(k)}
 const p=mk('div','kp'),B=(t,f)=>{const b=mk('button','',t);b.type='button';b.onclick=f;p.append(b)};
 B('Сохранить картинкой',png);
 B('Скопировать текстом',()=>cp(text(),'Текст скопирован. Можно прислать его в чат.'));
 B('Ссылка для другого устройства',async()=>cp(location.href.split('#')[0]+'#'+await zip(D),'Ссылка скопирована. Открой её на другом устройстве.'));
 B('Подставить черновик',()=>{if(!pusto(D)&&!confirm('Черновик заменит всё, что ты вписал. Продолжить?'))return;let o=MOY;try{const x=JSON.parse(localStorage.getItem(OLD));if(x?.ops?.length===8)o=x}catch(e){}D=izStaroy(o);save();draw();say('Черновик подставлен, правь под себя.')});
 B('Очистить всё',()=>{if(pusto(D)||!confirm('Стереть весь квадрат? Вернуть будет нельзя.'))return;D=norm();save();draw()});
 const m=mk('p','ks km');m.setAttribute('role','status');m.style.marginTop='8px';
 root.append(z,mk('p','ks kr'),g,p,m);fit();info();pick(act)}
async function cp(t,ok){try{await navigator.clipboard.writeText(t);say(ok)}catch(e){prompt('Скопируй вручную:',t)}}
const text=()=>'Цель: '+(D.g||'–')+'\nСрок: '+(D.s||'–')+'\n\n'+D.o.map((r,i)=>(i+1)+'. '+(r.n||'Опора '+(i+1))+'\n'+(r.a.filter(a=>a.t).map(a=>'- '+(a.d?'↻ ':'')+a.t).join('\n')||'- пусто')).join('\n\n');
// квадрат внутри ссылки: часть после # браузер на сервер не отправляет
const b64=u=>{let s='';u.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const un=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const pipe=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
async function zip(o){const u=new TextEncoder().encode(JSON.stringify(o));return window.CompressionStream?'z'+b64(await pipe(u,new CompressionStream('deflate'))):'j'+b64(u)}
async function unzip(h){let u=un(h.slice(1));if(h[0]==='z')u=await pipe(u,new DecompressionStream('deflate'));return norm(JSON.parse(new TextDecoder().decode(u)))}
async function izSsylki(){const h=location.hash.slice(1);if(!/^[zj][\w-]{20,}$/.test(h))return;let n;try{n=await unzip(h)}catch(e){say('Ссылка повреждена, квадрат из неё не открылся.');return}
 history.replaceState(null,'',location.pathname);
 if(!pusto(D)&&JSON.stringify(D)!==JSON.stringify(n)&&!confirm('На этом устройстве уже есть квадрат. Заменить его квадратом из ссылки?'))return;
 D=n;save();draw();say('Квадрат из ссылки открыт и сохранён здесь.')}
function kartinka(){
 const W=2400,P=48,T=210,G=18,S=(W-2*P-2*G)/3,C=S/3,c=document.createElement('canvas');c.width=W;c.height=T+S*3+G*2+P;const x=c.getContext('2d');
 x.fillStyle='#f6f6f4';x.fillRect(0,0,W,c.height);x.textAlign='center';x.textBaseline='middle';
 const lines=(t,w)=>{const o=[];let l='';for(let s of t.split(' ')){while(x.measureText(s).width>w){let n=s.length;while(n>1&&x.measureText(s.slice(0,n)).width>w)n--;if(l){o.push(l);l=''}o.push(s.slice(0,n));s=s.slice(n)}const y=l?l+' '+s:s;if(x.measureText(y).width>w){o.push(l);l=s}else l=y}if(l)o.push(l);return o};
 const put=(t,X,Y,w,h,f,b,max)=>{let z=max,L;for(;;z-=2){x.font=(b?'700 ':'400 ')+z+'px system-ui,-apple-system,sans-serif';L=lines(t,w);const cel=z<=20||t.split(' ').every(v=>x.measureText(v).width<=w);if(cel&&L.length*z*1.22<=h||z<=14)break}x.fillStyle=f;L.forEach((l,i)=>x.fillText(l,X,Y+(i-(L.length-1)/2)*z*1.22))};
 const cell=(X,Y,t,bg,f,b)=>{x.fillStyle=bg;x.beginPath();x.rect(X+3,Y+3,C-6,C-6);x.fill();if(t)put(t,X+C/2,Y+C/2,C-30,C-24,f,b,b?38:32)};
 put(D.g||'Моя цель',W/2,D.s?84:T/2,W-200,120,'#1b1c1e',true,60);if(D.s)put('Срок: '+D.s,W/2,172,W-200,40,'#6b6e74',false,32);
 for(let q=0;q<9;q++){const X=P+(q%3)*(S+G),Y=T+(q/3|0)*(S+G);x.fillStyle='#d9d9d4';x.fillRect(X,Y,S,S);
  for(let k=0;k<9;k++){const a=X+(k%3)*C,b=Y+(k/3|0)*C;
   if(q===4)k===4?cell(a,b,D.g||'Цель','#b5472f','#fff',true):cell(a,b,D.o[POS.indexOf(k)].n,'#e3ede9','#1b1c1e',true);
   else{const r=D.o[POS.indexOf(q)];if(k===4)cell(a,b,r.n,'#2f5d50','#fff',true);else{const v=r.a[POS.indexOf(k)];cell(a,b,v.t&&(v.d?'↻ ':'')+v.t,'#fff','#1b1c1e',false)}}}}
 return c}
function png(){kartinka().toBlob(async b=>{if(!b)return say('Картинка не получилась, попробуй ещё раз.');const f=new File([b],'moy-kvadrat.png',{type:'image/png'});
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=mk('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);say('Картинка сохранена в загрузки.')},'image/png')}
draw();izSsylki();addEventListener('hashchange',izSsylki);
// голос – под квадратом, чтобы сразу было видно, куда писать
const pl=document.querySelector('main>.box');if(pl){pl.querySelector('b').textContent='Как заполнять – голосом';root.after(pl)}
window.__kv={kartinka,zip,unzip,get D(){return D}};
})();
