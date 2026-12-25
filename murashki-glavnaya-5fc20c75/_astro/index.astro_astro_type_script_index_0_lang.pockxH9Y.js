var e=(e,t=document)=>t.querySelector(e),t=(e,t=document)=>[...t.querySelectorAll(e)];matchMedia(`(prefers-reduced-motion: reduce)`).matches||function(e,t,n){let r=t.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`low-power`});if(!r)return;let i=(e,t)=>{let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n},a=r.createProgram();if(r.attachShader(a,i(r.VERTEX_SHADER,`attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`)),r.attachShader(a,i(r.FRAGMENT_SHADER,`
precision highp float;
uniform sampler2D img; uniform vec2 res, isz, foc; uniform float t, cell; uniform vec3 w[4]; uniform vec3 cur;
float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
vec2 uv(vec2 px){ float s = max(res.x/isz.x, res.y/isz.y); vec2 d = isz*s; return (px + (d - res)*foc) / d; }
// Сила дрожи: резкий фронт и длинный хвост, пока кожа успокаивается
float wave(vec2 px){
  float m = max(res.x, res.y), k = 0.;
  for (int i = 0; i < 4; i++) {
    float a = t - w[i].z; if (w[i].z < 0. || a < 0.) continue;
    float d = distance(px, w[i].xy) / m; d += (n(px / m * 9. + float(i) * 7.) - .5) * .09;
    float x = a * .21 - d;
    float f = x < 0. ? exp(-x*x*1500.) : .42 * exp(-x*6.) + .58 * exp(-x*30.);
    k = max(k, f * smoothstep(1.4, .5, a * .21));
  }
  float c = distance(px, cur.xy) / m;
  return max(k, cur.z * exp(-c*c*260.) * .75);
}
void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  // Ряды сдвинуты на полклетки, чтобы бугорки ложились как поры, а не сеткой
  float row = floor(px.y / cell), off = mod(row, 2.) * .5;
  vec2 id = vec2(floor(px.x / cell + off), row), mid = (id + vec2(.5 - off, .5)) * cell, q = (px - mid) / cell;
  float k = wave(mid);
  // Каждая клетка дрожит в своём ритме, около 24 раз в секунду
  float beat = floor(t * 24. + h(id) * 24.);
  float own = h(id + 3.), on = smoothstep(.1, .5, k + (own - .5) * .55);
  vec2 shake = (vec2(h(id + beat), h(id.yx + beat + 9.)) - .5) * cell * 4.2 * k * k;
  vec3 soft = texture2D(img, uv(px + shake * .35)).rgb;
  vec3 pix = texture2D(img, uv(mid + shake)).rgb;
  vec3 c = mix(soft, pix, on * .86);
  // Бугорок: свет сверху слева, тень снизу справа
  float r = length(q) * (1.25 - own * .5), dome = smoothstep(.5, .12, r);
  float lit = dot(q, vec2(-.7, -.7));
  c += on * (.25 + k) * (lit * .55 * smoothstep(.56, .3, r) + dome * .05);
  c *= 1. - on * k * .16 * smoothstep(.36, .62, r);
  gl_FragColor = vec4(c, 1.);
}`)),r.linkProgram(a),!r.getProgramParameter(a,r.LINK_STATUS)){console.warn(`Шейдер не собрался`,r.getProgramInfoLog(a));return}r.useProgram(a),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.bindAttribLocation(a,0,`p`),r.vertexAttribPointer(r.getAttribLocation(a,`p`),2,r.FLOAT,!1,0,0);let o=e=>r.getUniformLocation(a,e),s={res:o(`res`),isz:o(`isz`),foc:o(`foc`),t:o(`t`),cell:o(`cell`),w:o(`w`),cur:o(`cur`)},c=0,l=0,u=1,d=!1,f=!1,p=0,m=0,h=.5,g=-1e4,_=-1e4,v=0,y=0,b=new Float32Array(12).fill(-1),x=performance.now(),S=()=>(performance.now()-x)/1e3,C=()=>getComputedStyle(n).objectPosition.split(` `).map(e=>parseFloat(e)/100),w=(e,t)=>{b.set([e*u,t*u,S()],m*3),m=(m+1)%4,h=S()+7.5},T=()=>{let[e,t]=C(),r=n.naturalWidth,i=n.naturalHeight,a=Math.max(c/r,l/i),[o,s]=n.currentSrc.includes(`-tel`)?[.42,.69]:[.44,.74];return[o*r*a-(r*a-c)*e,s*i*a-(i*a-l)*t]},E=()=>{r.bindTexture(r.TEXTURE_2D,r.createTexture()),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texImage2D(r.TEXTURE_2D,0,r.RGB,r.RGB,r.UNSIGNED_BYTE,n)},D=()=>{c=e.clientWidth,l=e.clientHeight,u=Math.min(devicePixelRatio||1,1.75),t.width=Math.round(c*u),t.height=Math.round(l*u),r.viewport(0,0,t.width,t.height)},O=()=>{let e=S();if(e>h){let[e,t]=T();w(e,t)}v+=(y-v)*.08;let[i,a]=C();r.uniform2f(s.res,t.width,t.height),r.uniform2f(s.isz,n.naturalWidth,n.naturalHeight),r.uniform2f(s.foc,i,a),r.uniform1f(s.t,e),r.uniform1f(s.cell,Math.round((c<700?5:7)*u)),r.uniform3fv(s.w,b),r.uniform3f(s.cur,g*u,_*u,v),r.drawArrays(r.TRIANGLES,0,3),f||(f=!0,t.classList.add(`on`)),d&&(p=requestAnimationFrame(O))},k=t=>{let n=e.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top]};e.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&([g,_]=k(e),y=1)}),e.addEventListener(`pointerleave`,()=>{y=0}),e.addEventListener(`click`,e=>{if(e.target.closest(`a,button`))return;let[t,n]=k(e);w(t,n)});let A=()=>{E(),D(),new ResizeObserver(D).observe(e),new IntersectionObserver(([e])=>{let t=e.isIntersecting;t&&!d?(d=!0,p=requestAnimationFrame(O)):t||(d=!1,cancelAnimationFrame(p))}).observe(e),n.addEventListener(`load`,E)};n.complete&&n.naturalWidth?A():n.addEventListener(`load`,A,{once:!0})}(e(`#hero`),e(`#hero-cv`),e(`#hero-pic`));var n=e(`#head`),r=scrollY,i=!1;addEventListener(`scroll`,()=>{i||(i=!0,requestAnimationFrame(()=>{let e=scrollY;n.classList.toggle(`is-solid`,e>innerHeight*.8),e>r+6&&e>160?n.classList.add(`is-hidden`):(e<r-8||e<160)&&n.classList.remove(`is-hidden`),r=e,i=!1}))},{passive:!0});var a=t(`.chap__pic`),o=t(`.chap__it`),s=new IntersectionObserver(e=>e.forEach(e=>{if(!e.isIntersecting)return;let t=o.indexOf(e.target);a.forEach((e,n)=>e.classList.toggle(`on`,n<=t))}),{rootMargin:`-50% 0px -50% 0px`});o.forEach(e=>s.observe(e));var c=e(`#programmy`),l=e(`#who`),u=t(`.tab`),d=e=>{c.dataset.p=e,t(`[data-who]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.who===e)))},f=t=>u.forEach(n=>{let r=n.id===`tab-${t}`;n.setAttribute(`aria-selected`,String(r)),e(`#pan-${n.id.slice(4)}`).toggleAttribute(`hidden`,!r),r&&(l.classList.toggle(`off`,!n.dataset.duo),n.dataset.duo||d(`1`))});u.forEach((e,t)=>{e.addEventListener(`click`,()=>f(e.id.slice(4))),e.addEventListener(`keydown`,e=>{let n={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!n)return;e.preventDefault();let r=u[(t+n+u.length)%u.length];r.focus(),f(r.id.slice(4))})}),t(`[data-who]`).forEach(e=>e.addEventListener(`click`,()=>d(e.dataset.who))),t(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>f(e.dataset.tab)));var p=e(`#lb`),m=e(`img`,p),h=()=>p.classList.remove(`on`);t(`[data-zoom]`).forEach(t=>t.addEventListener(`click`,()=>{m.src=t.dataset.zoom,m.alt=e(`img`,t).alt,p.classList.add(`on`)})),p.addEventListener(`click`,h);var g=e(`#sheet`),_=e=>{g.classList.toggle(`on`,e),g.setAttribute(`aria-hidden`,String(!e)),document.documentElement.style.overflow=e?`hidden`:``};t(`[data-sheet-open]`).forEach(e=>e.addEventListener(`click`,()=>_(!0))),t(`[data-sheet-close]`).forEach(e=>e.addEventListener(`click`,()=>_(!1))),addEventListener(`keydown`,e=>{e.key===`Escape`&&(h(),_(!1))});