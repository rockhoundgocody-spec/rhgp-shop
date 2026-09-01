import { mapById } from "@/lib/ripple-maps";

export type RippleParams = {
  viscosity: number;
  strength: number;
  mapId: string;
  rain: boolean;
  quiet?: boolean;
};

const VERT = `#version 300 es
const vec2 POS[3] = vec2[3](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
out vec2 vUv;
void main() {
  gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
  vUv = gl_Position.xy * 0.5 + 0.5;
}`;

const SIM = `#version 300 es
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
}`;

const DRAW = `#version 300 es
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
}`;

type Drop = { x: number; y: number; r: number; a: number };

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) throw new Error("shader");
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(s);
    gl.deleteShader(s);
    throw new Error(log || "compile");
  }
  return s;
}

function program(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const p = gl.createProgram();
  if (!p) throw new Error("program");
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
  return p;
}

export class RippleEngine {
  canvas: HTMLCanvasElement;
  params: RippleParams;
  private gl: WebGL2RenderingContext;
  private simProg: WebGLProgram;
  private drawProg: WebGLProgram;
  private tex: [WebGLTexture, WebGLTexture];
  private fbo: [WebGLFramebuffer, WebGLFramebuffer];
  private read = 0;
  private simW = 0;
  private simH = 0;
  private cssW = 0;
  private cssH = 0;
  private acc = 0;
  private t = 0;
  private queue: Drop[] = [];
  private lastX = -1;
  private lastY = -1;
  private rainT = 0;
  private loc: Record<string, WebGLUniformLocation | null> = {};

  constructor(canvas: HTMLCanvasElement, params: RippleParams) {
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, premultipliedAlpha: false });
    if (!gl) throw new Error("WebGL2 unavailable");
    gl.getExtension("EXT_color_buffer_float");
    gl.getExtension("OES_texture_float_linear");
    this.canvas = canvas;
    this.gl = gl;
    this.params = params;
    this.simProg = program(gl, VERT, SIM);
    this.drawProg = program(gl, VERT, DRAW);
    this.tex = [this.makeTex(4, 4), this.makeTex(4, 4)];
    this.fbo = [this.makeFbo(this.tex[0]!), this.makeFbo(this.tex[1]!)];
    this.cacheLoc();
  }

  resize(cssW: number, cssH: number) {
    const gl = this.gl;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(cssW * dpr));
    this.canvas.height = Math.max(1, Math.floor(cssH * dpr));
    this.canvas.style.width = `${cssW}px`;
    this.canvas.style.height = `${cssH}px`;
    this.cssW = cssW;
    this.cssH = cssH;
    const mobile = cssW < 640;
    const simW = Math.max(160, Math.min(mobile ? 360 : 720, Math.round(cssW / (mobile ? 2.2 : 1.7))));
    const simH = Math.max(120, Math.min(mobile ? 240 : 420, Math.round(cssH / (mobile ? 2.2 : 1.7))));
    if (simW === this.simW && simH === this.simH) return;
    this.simW = simW;
    this.simH = simH;
    gl.deleteTexture(this.tex[0]);
    gl.deleteTexture(this.tex[1]);
    gl.deleteFramebuffer(this.fbo[0]);
    gl.deleteFramebuffer(this.fbo[1]);
    this.tex = [this.makeTex(simW, simH), this.makeTex(simW, simH)];
    this.fbo = [this.makeFbo(this.tex[0]!), this.makeFbo(this.tex[1]!)];
    this.read = 0;
  }

  setMap(id: string) {
    this.params.mapId = id;
  }

  clear() {
    this.queue.length = 0;
    const gl = this.gl;
    gl.deleteTexture(this.tex[0]);
    gl.deleteTexture(this.tex[1]);
    gl.deleteFramebuffer(this.fbo[0]);
    gl.deleteFramebuffer(this.fbo[1]);
    this.tex = [this.makeTex(this.simW, this.simH), this.makeTex(this.simW, this.simH)];
    this.fbo = [this.makeFbo(this.tex[0]!), this.makeFbo(this.tex[1]!)];
    this.read = 0;
  }

  pointer(clientX: number, clientY: number, dragging: boolean) {
    const rect = this.canvas.getBoundingClientRect();
    const x = (clientX - rect.left) / Math.max(1, rect.width);
    const y = 1 - (clientY - rect.top) / Math.max(1, rect.height);
    const amp = this.params.strength * (dragging ? 0.0024 : 0.0007);
    const radius = dragging ? 0.028 : 0.018;
    if (dragging && this.lastX >= 0) {
      const dx = x - this.lastX;
      const dy = y - this.lastY;
      const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) * 80));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        this.enqueue(this.lastX + dx * t, this.lastY + dy * t, radius, amp);
      }
    } else {
      this.enqueue(x, y, radius, amp);
    }
    this.lastX = x;
    this.lastY = y;
  }

  pointerEnd() {
    this.lastX = -1;
    this.lastY = -1;
  }

  step(dt: number) {
    this.t += dt;
    if (this.params.rain) {
      this.rainT += dt;
      const interval = 0.045;
      while (this.rainT >= interval) {
        this.rainT -= interval;
        this.enqueue(Math.random(), Math.random(), 0.012 + Math.random() * 0.01, 0.08 + Math.random() * 0.12);
      }
    }
    this.acc += dt;
    const tick = 1 / 60;
    let n = 0;
    while (this.acc >= tick && n < 3) {
      this.simPass();
      this.acc -= tick;
      n++;
    }
    this.drawPass();
  }

  private enqueue(x: number, y: number, r: number, a: number) {
    if (this.queue.length > 64) this.queue.shift();
    this.queue.push({ x, y, r, a });
  }

  private simPass() {
    const gl = this.gl;
    const write = 1 - this.read;
    const drops = this.queue.splice(0, 8);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo[write]!);
    gl.viewport(0, 0, this.simW, this.simH);
    gl.useProgram(this.simProg);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex[this.read]!);
    gl.uniform1i(this.loc.simState, 0);
    gl.uniform2f(this.loc.simTexel, 1 / this.simW, 1 / this.simH);
    const damp = 0.91 + (1 - this.params.viscosity / 100) * 0.085;
    gl.uniform1f(this.loc.simDamp, damp);
    gl.uniform1i(this.loc.simDropCount, drops.length);
    for (let i = 0; i < 8; i++) {
      const d = drops[i];
      const loc = gl.getUniformLocation(this.simProg, `uDrops[${i}]`);
      if (d) gl.uniform4f(loc, d.x, d.y, d.r, d.a);
      else gl.uniform4f(loc, 0, 0, 1, 0);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.read = write;
  }

  private drawPass() {
    const gl = this.gl;
    const map = mapById(this.params.mapId);
    const c = map.stops.map((s) => s.map((v) => v / 255) as [number, number, number]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.useProgram(this.drawProg);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex[this.read]!);
    gl.uniform1i(this.loc.drawState, 0);
    gl.uniform2f(this.loc.drawTexel, 1 / this.simW, 1 / this.simH);
    gl.uniform3f(this.loc.c0, c[0]![0], c[0]![1], c[0]![2]);
    gl.uniform3f(this.loc.c1, c[1]![0], c[1]![1], c[1]![2]);
    gl.uniform3f(this.loc.c2, c[2]![0], c[2]![1], c[2]![2]);
    gl.uniform3f(this.loc.c3, c[3]![0], c[3]![1], c[3]![2]);
    gl.uniform3f(this.loc.c4, c[4]![0], c[4]![1], c[4]![2]);
    gl.uniform1f(this.loc.time, this.t);
    gl.uniform1f(this.loc.quiet, this.params.quiet ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private cacheLoc() {
    const gl = this.gl;
    this.loc = {
      simState: gl.getUniformLocation(this.simProg, "uState"),
      simTexel: gl.getUniformLocation(this.simProg, "uTexel"),
      simDamp: gl.getUniformLocation(this.simProg, "uDamp"),
      simDropCount: gl.getUniformLocation(this.simProg, "uDropCount"),
      drawState: gl.getUniformLocation(this.drawProg, "uState"),
      drawTexel: gl.getUniformLocation(this.drawProg, "uTexel"),
      c0: gl.getUniformLocation(this.drawProg, "uC0"),
      c1: gl.getUniformLocation(this.drawProg, "uC1"),
      c2: gl.getUniformLocation(this.drawProg, "uC2"),
      c3: gl.getUniformLocation(this.drawProg, "uC3"),
      c4: gl.getUniformLocation(this.drawProg, "uC4"),
      time: gl.getUniformLocation(this.drawProg, "uTime"),
      quiet: gl.getUniformLocation(this.drawProg, "uQuiet"),
    };
  }

  private makeTex(w: number, h: number) {
    const gl = this.gl;
    const tex = gl.createTexture();
    if (!tex) throw new Error("texture");
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.FLOAT, null);
    return tex;
  }

  private makeFbo(tex: WebGLTexture) {
    const gl = this.gl;
    const fbo = gl.createFramebuffer();
    if (!fbo) throw new Error("fbo");
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (!ok) throw new Error("framebuffer");
    return fbo;
  }
}
