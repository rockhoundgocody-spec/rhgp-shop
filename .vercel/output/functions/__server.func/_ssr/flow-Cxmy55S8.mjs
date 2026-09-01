import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Pause, f as Download, r as Shuffle, s as Play } from "../_libs/lucide-react.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/flow-Cxmy55S8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FLOW_PALETTES = [
	{
		id: "vault",
		label: "Vault",
		colors: [
			[
				184,
				168,
				136
			],
			[
				242,
				239,
				232
			],
			[
				122,
				143,
				124
			],
			[
				158,
				148,
				128
			]
		]
	},
	{
		id: "paprok",
		label: "Tourmaline",
		colors: [
			[
				212,
				106,
				138
			],
			[
				47,
				138,
				90
			],
			[
				232,
				176,
				188
			],
			[
				30,
				90,
				62
			]
		]
	},
	{
		id: "blanchard",
		label: "Fluorite",
		colors: [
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
				28,
				52,
				110
			],
			[
				210,
				222,
				240
			]
		]
	},
	{
		id: "merelani",
		label: "Tanzanite",
		colors: [
			[
				75,
				60,
				184
			],
			[
				106,
				88,
				212
			],
			[
				186,
				176,
				232
			],
			[
				32,
				24,
				88
			]
		]
	},
	{
		id: "muzo",
		label: "Emerald",
		colors: [
			[
				31,
				138,
				77
			],
			[
				186,
				220,
				176
			],
			[
				14,
				72,
				44
			],
			[
				232,
				228,
				218
			]
		]
	},
	{
		id: "sweet-home",
		label: "Rhodochrosite",
		colors: [
			[
				196,
				59,
				74
			],
			[
				232,
				150,
				148
			],
			[
				120,
				32,
				44
			],
			[
				242,
				214,
				210
			]
		]
	}
];
function paletteById(id) {
	return FLOW_PALETTES.find((p) => p.id === id) ?? FLOW_PALETTES[0];
}
/** Classic Perlin 3D, seeded permutation. */
function fade(t) {
	return t * t * t * (t * (t * 6 - 15) + 10);
}
function lerp(a, b, t) {
	return a + t * (b - a);
}
function grad(hash, x, y, z) {
	const h = hash & 15;
	const u = h < 8 ? x : y;
	const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
	return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
}
var Perlin3 = class {
	perm;
	constructor(seed) {
		const src = /* @__PURE__ */ new Uint8Array(256);
		for (let i = 0; i < 256; i++) src[i] = i;
		let s = seed >>> 0 || 1;
		for (let i = 255; i > 0; i--) {
			s = Math.imul(s, 1664525) + 1013904223 >>> 0;
			const j = s % (i + 1);
			const t = src[i];
			src[i] = src[j];
			src[j] = t;
		}
		const perm = /* @__PURE__ */ new Uint8Array(512);
		perm.set(src);
		perm.set(src, 256);
		this.perm = perm;
	}
	noise(x, y, z) {
		const p = this.perm;
		const X = Math.floor(x) & 255;
		const Y = Math.floor(y) & 255;
		const Z = Math.floor(z) & 255;
		const xf = x - Math.floor(x);
		const yf = y - Math.floor(y);
		const zf = z - Math.floor(z);
		const u = fade(xf);
		const v = fade(yf);
		const w = fade(zf);
		const A = p[X] + Y;
		const AA = p[A] + Z;
		const AB = p[A + 1] + Z;
		const B = p[X + 1] + Y;
		const BA = p[B] + Z;
		const BB = p[B + 1] + Z;
		return lerp(lerp(lerp(grad(p[AA], xf, yf, zf), grad(p[BA], xf - 1, yf, zf), u), lerp(grad(p[AB], xf, yf - 1, zf), grad(p[BB], xf - 1, yf - 1, zf), u), v), lerp(lerp(grad(p[AA + 1], xf, yf, zf - 1), grad(p[BA + 1], xf - 1, yf, zf - 1), u), lerp(grad(p[AB + 1], xf, yf - 1, zf - 1), grad(p[BB + 1], xf - 1, yf - 1, zf - 1), u), v), w);
	}
};
var TAU = Math.PI * 2;
var BG = [
	10,
	10,
	11
];
var FlowEngine = class {
	canvas;
	ctx;
	params;
	noise;
	x = /* @__PURE__ */ new Float32Array(0);
	y = /* @__PURE__ */ new Float32Array(0);
	shade = /* @__PURE__ */ new Float32Array(0);
	n = 0;
	z = 0;
	w = 0;
	h = 0;
	scale = .0022;
	palette;
	buckets = [];
	constructor(canvas, params) {
		const ctx = canvas.getContext("2d", { alpha: false });
		if (!ctx) throw new Error("Canvas 2D unavailable");
		this.canvas = canvas;
		this.ctx = ctx;
		this.params = params;
		this.noise = new Perlin3(params.seed);
		this.palette = paletteById(params.paletteId);
	}
	resize(cssW, cssH) {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		this.canvas.width = Math.max(1, Math.floor(cssW * dpr));
		this.canvas.height = Math.max(1, Math.floor(cssH * dpr));
		this.canvas.style.width = `${cssW}px`;
		this.canvas.style.height = `${cssH}px`;
		this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		this.w = cssW;
		this.h = cssH;
		const density = window.matchMedia("(max-width: 640px)").matches ? 140 : 70;
		const next = Math.max(800, Math.min(9e3, Math.floor(cssW * cssH / density)));
		if (next !== this.n) this.spawn(next);
		this.clear();
	}
	reseed(seed) {
		this.params.seed = seed;
		this.noise = new Perlin3(seed);
		this.z = 0;
		this.spawn(this.n);
		this.clear();
	}
	setPalette(id) {
		this.params.paletteId = id;
		this.palette = paletteById(id);
	}
	step(dt) {
		if (this.params.paused || this.n === 0) return;
		const speed = this.params.speed;
		const fade = .012 + (1 - this.params.trail / 100) * .14;
		this.ctx.fillStyle = `rgba(${BG[0]},${BG[1]},${BG[2]},${fade})`;
		this.ctx.fillRect(0, 0, this.w, this.h);
		const { x, y, shade, noise, scale, z, w, h } = this;
		const colors = this.palette.colors;
		while (this.buckets.length < colors.length) this.buckets.push([]);
		for (let c = 0; c < colors.length; c++) this.buckets[c].length = 0;
		this.z = z + dt * .07;
		for (let i = 0; i < this.n; i++) {
			const px = x[i];
			const py = y[i];
			const n1 = noise.noise(px * scale, py * scale, this.z);
			const n2 = noise.noise(px * scale + 19.1, py * scale + 7.3, this.z + 2.1);
			const angle = n1 * TAU;
			const mag = (.55 + n2 * .45) * speed;
			let nx = px + Math.cos(angle) * mag * dt;
			let ny = py + Math.sin(angle) * mag * dt;
			if (nx < 0) nx += w;
			else if (nx >= w) nx -= w;
			if (ny < 0) ny += h;
			else if (ny >= h) ny -= h;
			x[i] = nx;
			y[i] = ny;
			shade[i] = (n1 + 1) * .5;
		}
		for (let i = 0; i < this.n; i++) {
			const idx = Math.min(colors.length - 1, Math.floor(shade[i] * colors.length));
			this.buckets[idx].push(i);
		}
		for (let c = 0; c < colors.length; c++) {
			const list = this.buckets[c];
			if (list.length === 0) continue;
			const [r, g, b] = colors[c];
			this.ctx.fillStyle = `rgb(${r},${g},${b})`;
			for (const i of list) this.ctx.fillRect(x[i], y[i], 1.35, 1.35);
		}
	}
	snapshot() {
		return new Promise((resolve, reject) => {
			this.canvas.toBlob((blob) => {
				if (blob) resolve(blob);
				else reject(/* @__PURE__ */ new Error("Export failed"));
			}, "image/png");
		});
	}
	spawn(count) {
		this.n = count;
		this.x = new Float32Array(count);
		this.y = new Float32Array(count);
		this.shade = new Float32Array(count);
		let s = this.params.seed >>> 0;
		for (let i = 0; i < count; i++) {
			s = Math.imul(s, 1664525) + 1013904223 >>> 0;
			this.x[i] = s / 4294967296 * this.w;
			s = Math.imul(s, 1664525) + 1013904223 >>> 0;
			this.y[i] = s / 4294967296 * this.h;
		}
	}
	clear() {
		this.ctx.fillStyle = `rgb(${BG[0]},${BG[1]},${BG[2]})`;
		this.ctx.fillRect(0, 0, this.w, this.h);
	}
};
function FlowFieldCanvas({ params, engineRef }) {
	const canvasRef = (0, import_react.useRef)(null);
	const paramsRef = (0, import_react.useRef)(params);
	paramsRef.current = params;
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const engine = new FlowEngine(canvas, { ...paramsRef.current });
		engineRef.current = engine;
		const fit = () => {
			engine.resize(window.innerWidth, window.innerHeight);
		};
		fit();
		const ro = new ResizeObserver(fit);
		ro.observe(document.documentElement);
		let raf = 0;
		let last = performance.now();
		const loop = (now) => {
			const dt = Math.min(.1, (now - last) / 1e3);
			last = now;
			const p = paramsRef.current;
			engine.params.speed = p.speed;
			engine.params.trail = p.trail;
			engine.params.paused = p.paused;
			if (engine.params.paletteId !== p.paletteId) engine.setPalette(p.paletteId);
			engine.step(dt);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			engineRef.current = null;
		};
	}, [engineRef]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		className: "absolute inset-0 size-full touch-none",
		"aria-label": "Flow field"
	});
}
function FlowPage() {
	const engineRef = (0, import_react.useRef)(null);
	const [speed, setSpeed] = (0, import_react.useState)(90);
	const [trail, setTrail] = (0, import_react.useState)(62);
	const [paletteId, setPaletteId] = (0, import_react.useState)("vault");
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [seed, setSeed] = (0, import_react.useState)(20260823);
	const [open, setOpen] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
	}, []);
	const params = {
		speed,
		trail,
		paletteId,
		paused,
		seed
	};
	function randomize() {
		const next = Math.random() * 4294967295 >>> 0;
		setSeed(next);
		engineRef.current?.reseed(next);
	}
	async function exportPng() {
		const engine = engineRef.current;
		if (!engine) return;
		const blob = await engine.snapshot();
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `rockhound-field-${seed}.png`;
		a.click();
		URL.revokeObjectURL(url);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowFieldCanvas, {
			params,
			engineRef
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 md:p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "pointer-events-auto font-display text-xl text-fg no-underline",
					children: ["RockHound ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent",
						children: "Stop Shop"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs uppercase tracking-[0.14em] text-muted",
					children: "Field"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto flex flex-wrap justify-end gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "flex size-11 items-center justify-center rounded-sm border border-border bg-surface/90",
							"aria-label": paused ? "Play" : "Pause",
							onClick: () => setPaused((v) => !v),
							children: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex min-h-11 items-center gap-2 rounded-sm border border-border bg-surface/90 px-3 text-xs uppercase tracking-[0.12em]",
							onClick: randomize,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "size-3.5" }), "Seed"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex min-h-11 items-center gap-2 rounded-sm border border-border bg-surface/90 px-3 text-xs uppercase tracking-[0.12em]",
							onClick: () => void exportPng(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), "PNG"]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto max-w-xl rounded-lg border border-border bg-surface/90 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "mb-3 flex min-h-11 w-full items-center justify-between text-xs uppercase tracking-[0.12em] text-muted md:hidden",
					onClick: () => setOpen((v) => !v),
					children: ["Controls", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: open ? "Hide" : "Show" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("space-y-4", open ? "block" : "hidden md:block"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs text-muted",
							children: ["Speed", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 20,
								max: 220,
								value: speed,
								onChange: (e) => setSpeed(Number(e.target.value)),
								className: "h-11 w-full",
								suppressHydrationWarning: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs text-muted",
							children: ["Trail", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 8,
								max: 100,
								value: trail,
								onChange: (e) => setTrail(Number(e.target.value)),
								className: "h-11 w-full",
								suppressHydrationWarning: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-xs uppercase tracking-[0.12em] text-muted",
							children: "Palette"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: FLOW_PALETTES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("flex min-h-11 items-center gap-2 rounded-sm border px-3 text-xs", paletteId === p.id ? "border-accent text-fg" : "border-border text-muted"),
								onClick: () => setPaletteId(p.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "size-2.5 rounded-full",
									style: { background: `rgb(${p.colors[0].join(",")})` }
								}), p.label]
							}, p.id))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-subtle",
							children: ["Seed ", seed]
						})
					]
				})]
			})]
		})]
	});
}
//#endregion
export { FlowPage as component };
