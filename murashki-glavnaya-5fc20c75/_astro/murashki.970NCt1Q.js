function e(e,t,n,r){let i=t.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`low-power`});if(!i)return;let a=(e,t)=>{let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n},o=i.createProgram();if(i.attachShader(o,a(i.VERTEX_SHADER,`attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`)),i.attachShader(o,a(i.FRAGMENT_SHADER,`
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
}`)),i.linkProgram(o),!i.getProgramParameter(o,i.LINK_STATUS)){console.warn(`Шейдер не собрался`,i.getProgramInfoLog(o));return}i.useProgram(o),i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.bindAttribLocation(o,0,`p`),i.vertexAttribPointer(i.getAttribLocation(o,`p`),2,i.FLOAT,!1,0,0);let s=e=>i.getUniformLocation(o,e),c={res:s(`res`),isz:s(`isz`),foc:s(`foc`),t:s(`t`),cell:s(`cell`),w:s(`w`),cur:s(`cur`)},l=0,u=0,d=1,f=!1,p=!1,m=0,h=0,g=.5,_=-1e4,v=-1e4,y=0,b=0,x=new Float32Array(12).fill(-1),S=performance.now(),C=()=>(performance.now()-S)/1e3,w=()=>getComputedStyle(n).objectPosition.split(` `).map(e=>parseFloat(e)/100),T=(e,t)=>{x.set([e*d,t*d,C()],h*3),h=(h+1)%4,g=C()+7.5},E=()=>{let[e,t]=w(),i=n.naturalWidth,a=n.naturalHeight,o=Math.max(l/i,u/a),[s,c]=r??(n.currentSrc.includes(`-tel`)?[.42,.69]:[.44,.74]);return[s*i*o-(i*o-l)*e,c*a*o-(a*o-u)*t]},D=()=>{i.bindTexture(i.TEXTURE_2D,i.createTexture()),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texImage2D(i.TEXTURE_2D,0,i.RGB,i.RGB,i.UNSIGNED_BYTE,n)},O=()=>{l=e.clientWidth,u=e.clientHeight,d=Math.min(devicePixelRatio||1,1.75),t.width=Math.round(l*d),t.height=Math.round(u*d),i.viewport(0,0,t.width,t.height)},k=()=>{let e=C();if(e>g){let[e,t]=E();T(e,t)}y+=(b-y)*.08;let[r,a]=w();i.uniform2f(c.res,t.width,t.height),i.uniform2f(c.isz,n.naturalWidth,n.naturalHeight),i.uniform2f(c.foc,r,a),i.uniform1f(c.t,e),i.uniform1f(c.cell,Math.round((l<700?5:7)*d)),i.uniform3fv(c.w,x),i.uniform3f(c.cur,_*d,v*d,y),i.drawArrays(i.TRIANGLES,0,3),p||(p=!0,t.classList.add(`on`)),f&&(m=requestAnimationFrame(k))},A=t=>{let n=e.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top]};e.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&([_,v]=A(e),b=1)}),e.addEventListener(`pointerleave`,()=>{b=0}),e.addEventListener(`click`,e=>{if(e.target.closest(`a,button`))return;let[t,n]=A(e);T(t,n)});let j=()=>{D(),O(),new ResizeObserver(O).observe(e),new IntersectionObserver(([e])=>{let t=e.isIntersecting;t&&!f?(f=!0,m=requestAnimationFrame(k)):t||(f=!1,cancelAnimationFrame(m))}).observe(e),n.addEventListener(`load`,D)};n.complete&&n.naturalWidth?j():n.addEventListener(`load`,j,{once:!0})}export{e as t};