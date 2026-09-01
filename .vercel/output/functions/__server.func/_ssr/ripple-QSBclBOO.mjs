import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Eraser, p as CloudRain } from "../_libs/lucide-react.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as RippleCanvas, t as RIPPLE_MAPS } from "./ripple-canvas-IJkcTMtE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ripple-QSBclBOO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RipplePage() {
	const engineRef = (0, import_react.useRef)(null);
	const [viscosity, setViscosity] = (0, import_react.useState)(22);
	const [strength, setStrength] = (0, import_react.useState)(280);
	const [mapId, setMapId] = (0, import_react.useState)("vault");
	const [rain, setRain] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setRain(false);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RippleCanvas, {
			params: {
				viscosity,
				strength,
				mapId,
				rain
			},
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
					children: "Ripple"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto flex flex-wrap justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: cn("flex min-h-11 items-center gap-2 rounded-sm border px-3 text-xs uppercase tracking-[0.12em]", rain ? "border-accent bg-surface/90 text-fg" : "border-border bg-surface/90 text-muted"),
						onClick: () => setRain((v) => !v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "size-3.5" }), "Rain"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex min-h-11 items-center gap-2 rounded-sm border border-border bg-surface/90 px-3 text-xs uppercase tracking-[0.12em]",
						onClick: () => engineRef.current?.clear(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eraser, { className: "size-3.5" }), "Clear"]
					})]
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Move across the surface. Drag for heavier waves."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs text-muted",
							children: ["Viscosity", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 4,
								max: 92,
								value: viscosity,
								onChange: (e) => setViscosity(Number(e.target.value)),
								className: "h-11 w-full",
								suppressHydrationWarning: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs text-muted",
							children: ["Wave strength", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 40,
								max: 420,
								value: strength,
								onChange: (e) => setStrength(Number(e.target.value)),
								className: "h-11 w-full",
								suppressHydrationWarning: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-xs uppercase tracking-[0.12em] text-muted",
							children: "Color map"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: RIPPLE_MAPS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("flex min-h-11 items-center gap-2 rounded-sm border px-3 text-xs", mapId === m.id ? "border-accent text-fg" : "border-border text-muted"),
								onClick: () => setMapId(m.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "size-2.5 rounded-full",
									style: { background: `rgb(${m.stops[3].join(",")})` }
								}), m.label]
							}, m.id))
						})] })
					]
				})]
			})]
		})]
	});
}
//#endregion
export { RipplePage as component };
