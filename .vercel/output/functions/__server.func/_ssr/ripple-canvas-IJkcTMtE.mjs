import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ripple-canvas-IJkcTMtE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RIPPLE_MAPS = [
	{
		id: "vault",
		label: "Vault",
		stops: [
			[
				10,
				10,
				11
			],
			[
				42,
				40,
				36
			],
			[
				122,
				143,
				124
			],
			[
				184,
				168,
				136
			],
			[
				242,
				239,
				232
			]
		]
	},
	{
		id: "pool",
		label: "Pool",
		stops: [
			[
				6,
				18,
				28
			],
			[
				18,
				64,
				88
			],
			[
				48,
				140,
				158
			],
			[
				164,
				214,
				216
			],
			[
				232,
				244,
				242
			]
		]
	},
	{
		id: "fluorite",
		label: "Fluorite",
		stops: [
			[
				8,
				12,
				28
			],
			[
				28,
				52,
				110
			],
			[
				61,
				111,
				214
			],
			[
				154,
				188,
				232
			],
			[
				230,
				236,
				246
			]
		]
	},
	{
		id: "ink",
		label: "Ink",
		stops: [
			[
				10,
				10,
				11
			],
			[
				28,
				28,
				30
			],
			[
				90,
				88,
				82
			],
			[
				180,
				176,
				168
			],
			[
				242,
				239,
				232
			]
		]
	},
	{
		id: "tourmaline",
		label: "Tourmaline",
		stops: [
			[
				12,
				22,
				16
			],
			[
				30,
				90,
				62
			],
			[
				47,
				138,
				90
			],
			[
				212,
				106,
				138
			],
			[
				242,
				214,
				218
			]
		]
	}
];
function mapById(id) {
	return RIPPLE_MAPS.find((m) => m.id === id) ?? RIPPLE_MAPS[0];
}
var VERT = `#version 300 es
const vec2 POS[3] = vec2[3](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
out vec2 vUv;
void main() {
  gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
  vUv = gl_Position.xy * 0.5 + 0.5;
}`;
var SIM = `#version 300 es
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
var DRAW = `#version 300 es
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
function compile(gl, type, src) {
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
function program(gl, vs, fs) {
	const p = gl.createProgram();
	if (!p) throw new Error("program");
	gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
	gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
	gl.linkProgram(p);
	if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
	return p;
}
var RippleEngine = class {
	canvas;
	params;
	gl;
	simProg;
	drawProg;
	tex;
	fbo;
	read = 0;
	simW = 0;
	simH = 0;
	cssW = 0;
	cssH = 0;
	acc = 0;
	t = 0;
	queue = [];
	lastX = -1;
	lastY = -1;
	rainT = 0;
	loc = {};
	constructor(canvas, params) {
		const gl = canvas.getContext("webgl2", {
			alpha: false,
			antialias: false,
			premultipliedAlpha: false
		});
		if (!gl) throw new Error("WebGL2 unavailable");
		gl.getExtension("EXT_color_buffer_float");
		gl.getExtension("OES_texture_float_linear");
		this.canvas = canvas;
		this.gl = gl;
		this.params = params;
		this.simProg = program(gl, VERT, SIM);
		this.drawProg = program(gl, VERT, DRAW);
		this.tex = [this.makeTex(4, 4), this.makeTex(4, 4)];
		this.fbo = [this.makeFbo(this.tex[0]), this.makeFbo(this.tex[1])];
		this.cacheLoc();
	}
	resize(cssW, cssH) {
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
		this.fbo = [this.makeFbo(this.tex[0]), this.makeFbo(this.tex[1])];
		this.read = 0;
	}
	setMap(id) {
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
		this.fbo = [this.makeFbo(this.tex[0]), this.makeFbo(this.tex[1])];
		this.read = 0;
	}
	pointer(clientX, clientY, dragging) {
		const rect = this.canvas.getBoundingClientRect();
		const x = (clientX - rect.left) / Math.max(1, rect.width);
		const y = 1 - (clientY - rect.top) / Math.max(1, rect.height);
		const amp = this.params.strength * (dragging ? .0024 : 7e-4);
		const radius = dragging ? .028 : .018;
		if (dragging && this.lastX >= 0) {
			const dx = x - this.lastX;
			const dy = y - this.lastY;
			const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) * 80));
			for (let i = 0; i <= steps; i++) {
				const t = i / steps;
				this.enqueue(this.lastX + dx * t, this.lastY + dy * t, radius, amp);
			}
		} else this.enqueue(x, y, radius, amp);
		this.lastX = x;
		this.lastY = y;
	}
	pointerEnd() {
		this.lastX = -1;
		this.lastY = -1;
	}
	step(dt) {
		this.t += dt;
		if (this.params.rain) {
			this.rainT += dt;
			const interval = .045;
			while (this.rainT >= interval) {
				this.rainT -= interval;
				this.enqueue(Math.random(), Math.random(), .012 + Math.random() * .01, .08 + Math.random() * .12);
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
	enqueue(x, y, r, a) {
		if (this.queue.length > 64) this.queue.shift();
		this.queue.push({
			x,
			y,
			r,
			a
		});
	}
	simPass() {
		const gl = this.gl;
		const write = 1 - this.read;
		const drops = this.queue.splice(0, 8);
		gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo[write]);
		gl.viewport(0, 0, this.simW, this.simH);
		gl.useProgram(this.simProg);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, this.tex[this.read]);
		gl.uniform1i(this.loc.simState, 0);
		gl.uniform2f(this.loc.simTexel, 1 / this.simW, 1 / this.simH);
		const damp = .91 + (1 - this.params.viscosity / 100) * .085;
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
	drawPass() {
		const gl = this.gl;
		const c = mapById(this.params.mapId).stops.map((s) => s.map((v) => v / 255));
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.viewport(0, 0, this.canvas.width, this.canvas.height);
		gl.useProgram(this.drawProg);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, this.tex[this.read]);
		gl.uniform1i(this.loc.drawState, 0);
		gl.uniform2f(this.loc.drawTexel, 1 / this.simW, 1 / this.simH);
		gl.uniform3f(this.loc.c0, c[0][0], c[0][1], c[0][2]);
		gl.uniform3f(this.loc.c1, c[1][0], c[1][1], c[1][2]);
		gl.uniform3f(this.loc.c2, c[2][0], c[2][1], c[2][2]);
		gl.uniform3f(this.loc.c3, c[3][0], c[3][1], c[3][2]);
		gl.uniform3f(this.loc.c4, c[4][0], c[4][1], c[4][2]);
		gl.uniform1f(this.loc.time, this.t);
		gl.uniform1f(this.loc.quiet, this.params.quiet ? 1 : 0);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
	}
	cacheLoc() {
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
			quiet: gl.getUniformLocation(this.drawProg, "uQuiet")
		};
	}
	makeTex(w, h) {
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
	makeFbo(tex) {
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
};
function RippleCanvas({ params, engineRef, className, intro = true }) {
	const wrapRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const paramsRef = (0, import_react.useRef)(params);
	paramsRef.current = params;
	const localEngine = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		const wrap = wrapRef.current;
		if (!canvas || !wrap) return;
		let engine;
		try {
			engine = new RippleEngine(canvas, { ...paramsRef.current });
		} catch {
			return;
		}
		localEngine.current = engine;
		if (engineRef) engineRef.current = engine;
		const fit = () => engine.resize(wrap.clientWidth || window.innerWidth, wrap.clientHeight || window.innerHeight);
		fit();
		if (intro && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			engine.pointer(wrap.clientWidth * .5, wrap.clientHeight * .42, false);
			engine.pointerEnd();
		}
		const ro = new ResizeObserver(fit);
		ro.observe(wrap);
		let raf = 0;
		let last = performance.now();
		const loop = (now) => {
			const dt = Math.min(.1, (now - last) / 1e3);
			last = now;
			const p = paramsRef.current;
			engine.params.viscosity = p.viscosity;
			engine.params.strength = p.strength;
			engine.params.rain = p.rain;
			engine.params.mapId = p.mapId;
			engine.params.quiet = p.quiet;
			engine.step(dt);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			localEngine.current = null;
			if (engineRef) engineRef.current = null;
		};
	}, [engineRef, intro]);
	function onPointerDown(e) {
		e.currentTarget.setPointerCapture(e.pointerId);
		localEngine.current?.pointer(e.clientX, e.clientY, false);
	}
	function onPointerMove(e) {
		const drag = e.currentTarget.hasPointerCapture(e.pointerId);
		localEngine.current?.pointer(e.clientX, e.clientY, drag);
	}
	function onPointerUp(e) {
		if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
		localEngine.current?.pointerEnd();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: wrapRef,
		className: cn("absolute inset-0", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			className: "size-full touch-none",
			"aria-label": "Ripple surface",
			onPointerDown,
			onPointerMove,
			onPointerUp,
			onPointerCancel: onPointerUp,
			onPointerLeave: () => localEngine.current?.pointerEnd()
		})
	});
}
//#endregion
export { RippleCanvas as n, RIPPLE_MAPS as t };
