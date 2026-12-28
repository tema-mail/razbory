const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// появление блоков
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.r').forEach(e=>io.observe(e));
// шапка: вниз – уезжает, вверх – возвращается
let y0=scrollY,tick=0;const top_=$('.top');
addEventListener('scroll',()=>{if(tick)return;tick=requestAnimationFrame(()=>{const y=scrollY;if(y<120||y<y0-8)top_.classList.remove('is-up');else if(y>y0+4)top_.classList.add('is-up');y0=y;tick=0})},{passive:true});
// свет по графиту идёт за курсором
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)$$('.svet').forEach(s=>{let f=0;
 s.addEventListener('pointermove',e=>{if(f)return;f=requestAnimationFrame(()=>{const b=s.getBoundingClientRect();s.style.setProperty('--mx',e.clientX-b.left+'px');s.style.setProperty('--my',e.clientY-b.top+'px');s.classList.add('is-lit');f=0})});
 s.addEventListener('pointerleave',()=>s.classList.remove('is-lit'))});
// услуги
const us=$$('.usl__i'),on=b=>us.forEach(u=>{const v=u===b;u.classList.toggle('is-on',v);u.setAttribute('aria-expanded',v)});
us.forEach(u=>{u.addEventListener('click',()=>on(u));u.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&innerWidth>900)on(u)})});
// работы
$$('[data-go]').forEach(b=>b.onclick=()=>{const r=$('#rab');r.scrollBy({left:b.dataset.go*($('.rab__i').offsetWidth+16),behavior:'smooth'})});
// отзывы
const show=b=>{$$('.lico.is-on').forEach(x=>x.classList.remove('is-on'));b.classList.add('is-on');$('#who').textContent=b.dataset.n;$('#role').textContent=b.dataset.r};
$$('.lico[data-id]').forEach(b=>{b.addEventListener('pointerenter',()=>show(b));b.addEventListener('focus',()=>show(b));
 b.onclick=()=>{show(b);$('#vidbox').innerHTML=`<iframe src="https://vkvideo.ru/video_ext.php?oid=-213005931&id=${b.dataset.id}&hd=2" allow="autoplay; encrypted-media; fullscreen" title="Видеоотзыв: ${b.dataset.n}"></iframe>`; $('#vidvk').href=`https://vk.ru/video-213005931_${b.dataset.id}`;$('#vid').showModal()}});
$('#vid').addEventListener('close',()=>$('#vidbox').innerHTML='');
// окна
$('#svyaz').onclick=()=>$('#sheet').showModal();
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));
// расчёт
const nf=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0'),bud=$('#bud'),chek=$('#chek');
const calc=()=>{const b=+bud.value,c=+chek.value.replace(/\D/g,'')||0,z=b/25*.05,p=z*.2;bud.style.setProperty('--p',(b-bud.min)/(bud.max-bud.min)*100+'%');$('#budv').textContent=nf(b)+'\u00a0₽';$('#cz').textContent=nf(z);$('#cp').textContent=nf(p);$('#cv').textContent=nf(Math.round(p)*c)+'\u00a0₽'};
bud.oninput=calc;chek.oninput=()=>{const d=chek.value.replace(/\D/g,'').slice(0,8);chek.value=d?nf(+d):'';calc()};calc();
// форма: на макете ничего не отправляем и говорим об этом
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=$('#msg');const ph=f.phone.value.replace(/\D/g,'');
 const bad=[[f.elements.name,!f.elements.name.value.trim(),'Напишите имя'],[f.elements.phone,ph.length<11,'Проверьте телефон: нужно 11 цифр'],[f.elements.ok,!f.elements.ok.checked,'Поставьте галочку согласия']];
 bad.forEach(([i,b])=>i.setAttribute('aria-invalid',b));const x=bad.find(b=>b[1]);if(x){m.textContent=x[2];x[0].focus();return}
 m.textContent='Это макет страницы: заявка никуда не отправлена.'});
