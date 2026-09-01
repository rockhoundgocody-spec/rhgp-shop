import{n as e,o as t,r as n}from"./with-selector-DN3lmfWr.js";import{t as r}from"./utils-Dk_44zMo.js";var i=t(n(),1),a=[{id:`vault`,label:`Vault`,stops:[[10,10,11],[42,40,36],[122,143,124],[184,168,136],[242,239,232]]},{id:`pool`,label:`Pool`,stops:[[6,18,28],[18,64,88],[48,140,158],[164,214,216],[232,244,242]]},{id:`fluorite`,label:`Fluorite`,stops:[[8,12,28],[28,52,110],[61,111,214],[154,188,232],[230,236,246]]},{id:`ink`,label:`Ink`,stops:[[10,10,11],[28,28,30],[90,88,82],[180,176,168],[242,239,232]]},{id:`tourmaline`,label:`Tourmaline`,stops:[[12,22,16],[30,90,62],[47,138,90],[212,106,138],[242,214,218]]}];function o(e){return a.find(t=>t.id===e)??a[0]}var s=`#version 300 es
const vec2 POS[3] = vec2[3](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
out vec2 vUv;
void main() {
  gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
  vUv = gl_Position.xy * 0.5 + 0.5;
}`,c=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 frag;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uDamp;
uniform vec4 uDrops[8];
uniform int uDropCount;

void main() {
  vec2 uv = vUv;
  if (uv.x <= uTexel.x || uv.x >= 1.0 - uTexel.x || uv.y <= uTexel.y || uv.y >= 1.0 - uTexel.y) {
    frag = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  vec4 st = texture(uState, uv);
  float h = st.r;
  float prev = st.g;
  float n = texture(uState, uv + vec2(0.0, uTexel.y)).r;
  float s = texture(uState, uv - vec2(0.0, uTexel.y)).r;
  float e = texture(uState, uv + vec2(uTexel.x, 0.0)).r;
  float w = texture(uState, uv - vec2(uTexel.x, 0.0)).r;
  float ne = texture(uState, uv + vec2(uTexel.x, uTexel.y)).r;
  float nw = texture(uState, uv + vec2(-uTexel.x, uTexel.y)).r;
  float se = texture(uState, uv + vec2(uTexel.x, -uTexel.y)).r;
  float sw = texture(uState, uv + vec2(-uTexel.x, -uTexel.y)).r;
  float next = ((n + s + e + w) * 0.7 + (ne + nw + se + sw) * 0.3) * 0.5 - prev;
  next *= uDamp;
  for (int i = 0; i < 8; i++) {
    if (i >= uDropCount) break;
    vec4 d = uDrops[i];
    vec2 p = (uv - d.xy) / max(d.z, 0.0008);
    float fall = max(0.0, 1.0 - dot(p, p));
    next += d.w * fall * fall;
  }
  frag = vec4(next, h, 0.0, 1.0);
}`,l=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 frag;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform vec3 uC4;
uniform float uTime;
uniform float uQuiet;

void main() {
  vec2 uv = vUv;
  float h = texture(uState, uv).r;
  float hx = texture(uState, uv + vec2(uTexel.x, 0.0)).r - texture(uState, uv - vec2(uTexel.x, 0.0)).r;
  float hy = texture(uState, uv + vec2(0.0, uTexel.y)).r - texture(uState, uv - vec2(0.0, uTexel.y)).r;
  vec3 n = normalize(vec3(-hx * 1.8, -hy * 1.8, 0.28));
  float ndv = max(dot(n, vec3(0.0, 0.0, 1.0)), 0.0);
  float fresnel = pow(1.0 - ndv, 3.2);
  vec2 distort = n.xy * mix(0.09, 0.03, uQuiet);
  vec2 ruv = uv + distort;
  float wave = sin((ruv.x * 38.0 + ruv.y * 12.0) + uTime * mix(0.7, 0.15, uQuiet) + h * 6.0);
  float caustic = pow(0.55 + 0.45 * wave * sin(ruv.y * 42.0 - uTime * 0.45), 4.0);
  caustic *= mix(1.0, 0.1, uQuiet);
  float depth = clamp(ruv.y * 0.75 + 0.12 - h * 0.04, 0.0, 1.0);
  vec3 deep = mix(uC0, uC1, depth);
  vec3 floorc = mix(deep, uC2, caustic * mix(0.55, 0.12, uQuiet));
  vec3 sky = mix(uC3, uC4, clamp(n.y * 0.55 + 0.5, 0.0, 1.0));
  vec3 L = normalize(vec3(0.32, 0.72, 0.58));
  float spec = pow(max(dot(n, L), 0.0), 72.0) * mix(1.0, 0.35, uQuiet);
  float foam = smoothstep(0.12, 0.28, length(n.xy)) * mix(1.0, 0.2, uQuiet);
  vec3 col = mix(floorc, sky, fresnel * mix(0.88, 0.28, uQuiet));
  col += spec * uC4 * 1.15;
  col = mix(col, uC4, foam * 0.22);
  col = pow(max(col, 0.0), vec3(0.92));
  frag = vec4(col, 1.0);
}`;function u(e,t,n){let r=e.createShader(t);if(!r)throw Error(`shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(t||`compile`)}return r}function d(e,t,n){let r=e.createProgram();if(!r)throw Error(`program`);if(e.attachShader(r,u(e,e.VERTEX_SHADER,t)),e.attachShader(r,u(e,e.FRAGMENT_SHADER,n)),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)||`link`);return r}var f=class{canvas;params;gl;simProg;drawProg;tex;fbo;read=0;simW=0;simH=0;cssW=0;cssH=0;acc=0;t=0;queue=[];lastX=-1;lastY=-1;rainT=0;loc={};constructor(e,t){let n=e.getContext(`webgl2`,{alpha:!1,antialias:!1,premultipliedAlpha:!1});if(!n)throw Error(`WebGL2 unavailable`);n.getExtension(`EXT_color_buffer_float`),n.getExtension(`OES_texture_float_linear`),this.canvas=e,this.gl=n,this.params=t,this.simProg=d(n,s,c),this.drawProg=d(n,s,l),this.tex=[this.makeTex(4,4),this.makeTex(4,4)],this.fbo=[this.makeFbo(this.tex[0]),this.makeFbo(this.tex[1])],this.cacheLoc()}resize(e,t){let n=this.gl,r=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.max(1,Math.floor(e*r)),this.canvas.height=Math.max(1,Math.floor(t*r)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.cssW=e,this.cssH=t;let i=e<640,a=Math.max(160,Math.min(i?360:720,Math.round(e/(i?2.2:1.7)))),o=Math.max(120,Math.min(i?240:420,Math.round(t/(i?2.2:1.7))));(a!==this.simW||o!==this.simH)&&(this.simW=a,this.simH=o,n.deleteTexture(this.tex[0]),n.deleteTexture(this.tex[1]),n.deleteFramebuffer(this.fbo[0]),n.deleteFramebuffer(this.fbo[1]),this.tex=[this.makeTex(a,o),this.makeTex(a,o)],this.fbo=[this.makeFbo(this.tex[0]),this.makeFbo(this.tex[1])],this.read=0)}setMap(e){this.params.mapId=e}clear(){this.queue.length=0;let e=this.gl;e.deleteTexture(this.tex[0]),e.deleteTexture(this.tex[1]),e.deleteFramebuffer(this.fbo[0]),e.deleteFramebuffer(this.fbo[1]),this.tex=[this.makeTex(this.simW,this.simH),this.makeTex(this.simW,this.simH)],this.fbo=[this.makeFbo(this.tex[0]),this.makeFbo(this.tex[1])],this.read=0}pointer(e,t,n){let r=this.canvas.getBoundingClientRect(),i=(e-r.left)/Math.max(1,r.width),a=1-(t-r.top)/Math.max(1,r.height),o=this.params.strength*(n?.0024:7e-4),s=n?.028:.018;if(n&&this.lastX>=0){let e=i-this.lastX,t=a-this.lastY,n=Math.max(1,Math.ceil(Math.hypot(e,t)*80));for(let r=0;r<=n;r++){let i=r/n;this.enqueue(this.lastX+e*i,this.lastY+t*i,s,o)}}else this.enqueue(i,a,s,o);this.lastX=i,this.lastY=a}pointerEnd(){this.lastX=-1,this.lastY=-1}step(e){if(this.t+=e,this.params.rain){this.rainT+=e;let t=.045;for(;this.rainT>=t;)this.rainT-=t,this.enqueue(Math.random(),Math.random(),.012+Math.random()*.01,.08+Math.random()*.12)}this.acc+=e;let t=1/60,n=0;for(;this.acc>=t&&n<3;)this.simPass(),this.acc-=t,n++;this.drawPass()}enqueue(e,t,n,r){this.queue.length>64&&this.queue.shift(),this.queue.push({x:e,y:t,r:n,a:r})}simPass(){let e=this.gl,t=1-this.read,n=this.queue.splice(0,8);e.bindFramebuffer(e.FRAMEBUFFER,this.fbo[t]),e.viewport(0,0,this.simW,this.simH),e.useProgram(this.simProg),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.tex[this.read]),e.uniform1i(this.loc.simState,0),e.uniform2f(this.loc.simTexel,1/this.simW,1/this.simH);let r=.91+(1-this.params.viscosity/100)*.085;e.uniform1f(this.loc.simDamp,r),e.uniform1i(this.loc.simDropCount,n.length);for(let t=0;t<8;t++){let r=n[t],i=e.getUniformLocation(this.simProg,`uDrops[${t}]`);r?e.uniform4f(i,r.x,r.y,r.r,r.a):e.uniform4f(i,0,0,1,0)}e.drawArrays(e.TRIANGLES,0,3),this.read=t}drawPass(){let e=this.gl,t=o(this.params.mapId).stops.map(e=>e.map(e=>e/255));e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.useProgram(this.drawProg),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.tex[this.read]),e.uniform1i(this.loc.drawState,0),e.uniform2f(this.loc.drawTexel,1/this.simW,1/this.simH),e.uniform3f(this.loc.c0,t[0][0],t[0][1],t[0][2]),e.uniform3f(this.loc.c1,t[1][0],t[1][1],t[1][2]),e.uniform3f(this.loc.c2,t[2][0],t[2][1],t[2][2]),e.uniform3f(this.loc.c3,t[3][0],t[3][1],t[3][2]),e.uniform3f(this.loc.c4,t[4][0],t[4][1],t[4][2]),e.uniform1f(this.loc.time,this.t),e.uniform1f(this.loc.quiet,+!!this.params.quiet),e.drawArrays(e.TRIANGLES,0,3)}cacheLoc(){let e=this.gl;this.loc={simState:e.getUniformLocation(this.simProg,`uState`),simTexel:e.getUniformLocation(this.simProg,`uTexel`),simDamp:e.getUniformLocation(this.simProg,`uDamp`),simDropCount:e.getUniformLocation(this.simProg,`uDropCount`),drawState:e.getUniformLocation(this.drawProg,`uState`),drawTexel:e.getUniformLocation(this.drawProg,`uTexel`),c0:e.getUniformLocation(this.drawProg,`uC0`),c1:e.getUniformLocation(this.drawProg,`uC1`),c2:e.getUniformLocation(this.drawProg,`uC2`),c3:e.getUniformLocation(this.drawProg,`uC3`),c4:e.getUniformLocation(this.drawProg,`uC4`),time:e.getUniformLocation(this.drawProg,`uTime`),quiet:e.getUniformLocation(this.drawProg,`uQuiet`)}}makeTex(e,t){let n=this.gl,r=n.createTexture();if(!r)throw Error(`texture`);return n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texImage2D(n.TEXTURE_2D,0,n.RGBA16F,e,t,0,n.RGBA,n.FLOAT,null),r}makeFbo(e){let t=this.gl,n=t.createFramebuffer();if(!n)throw Error(`fbo`);t.bindFramebuffer(t.FRAMEBUFFER,n),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0);let r=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;if(t.bindFramebuffer(t.FRAMEBUFFER,null),!r)throw Error(`framebuffer`);return n}},p=e();function m({params:e,engineRef:t,className:n,intro:a=!0}){let o=(0,i.useRef)(null),s=(0,i.useRef)(null),c=(0,i.useRef)(e);c.current=e;let l=(0,i.useRef)(null);(0,i.useEffect)(()=>{let e=s.current,n=o.current;if(!e||!n)return;let r;try{r=new f(e,{...c.current})}catch{return}l.current=r,t&&(t.current=r);let i=()=>r.resize(n.clientWidth||window.innerWidth,n.clientHeight||window.innerHeight);i(),a&&!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(r.pointer(n.clientWidth*.5,n.clientHeight*.42,!1),r.pointerEnd());let u=new ResizeObserver(i);u.observe(n);let d=0,p=performance.now(),m=e=>{let t=Math.min(.1,(e-p)/1e3);p=e;let n=c.current;r.params.viscosity=n.viscosity,r.params.strength=n.strength,r.params.rain=n.rain,r.params.mapId=n.mapId,r.params.quiet=n.quiet,r.step(t),d=requestAnimationFrame(m)};return d=requestAnimationFrame(m),()=>{cancelAnimationFrame(d),u.disconnect(),l.current=null,t&&(t.current=null)}},[t,a]);function u(e){e.currentTarget.setPointerCapture(e.pointerId),l.current?.pointer(e.clientX,e.clientY,!1)}function d(e){let t=e.currentTarget.hasPointerCapture(e.pointerId);l.current?.pointer(e.clientX,e.clientY,t)}function m(e){e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId),l.current?.pointerEnd()}return(0,p.jsx)(`div`,{ref:o,className:r(`absolute inset-0`,n),children:(0,p.jsx)(`canvas`,{ref:s,className:`size-full touch-none`,"aria-label":`Ripple surface`,onPointerDown:u,onPointerMove:d,onPointerUp:m,onPointerCancel:m,onPointerLeave:()=>l.current?.pointerEnd()})})}export{a as n,m as t};