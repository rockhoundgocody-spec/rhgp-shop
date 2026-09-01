import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as specimens, t as formatUsd } from "./specimens-CmOSF-U2.mjs";
import { t as useCart } from "./cart-store-B3zIzeol.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as Route$2 } from "./router-5zUYdk1u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/studio-ipUmzQlV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StudioPage() {
	const { id } = Route$2.useSearch();
	const specimen = specimens.find((s) => s.id === id) ?? specimens[0];
	const add = useCart((s) => s.add);
	const inBag = useCart((s) => s.has)(specimen.id);
	const [Scene, setScene] = (0, import_react.useState)(null);
	const [autoRotate, setAutoRotate] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoRotate(false);
		let alive = true;
		import("./specimen-scene-D4gdjNy4.mjs").then((m) => {
			if (alive) setScene(() => m.SpecimenScene);
		});
		return () => {
			alive = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 h-full w-full",
			children: Scene ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scene, {
				specimenId: specimen.id,
				autoRotate
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-full items-center justify-center text-sm text-muted",
				children: "Preparing the piece"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "pointer-events-auto text-fg no-underline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-display text-lg font-light tracking-wide",
						children: "RockHound"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs uppercase tracking-widest text-muted",
						children: "Stop Shop"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "pointer-events-auto min-h-11 text-xs uppercase tracking-widest text-muted hover:text-fg",
					onClick: () => setAutoRotate((v) => !v),
					children: autoRotate ? "Still" : "Turn"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-widest text-muted",
						children: specimen.locality
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl font-light italic leading-none md:text-6xl",
						children: specimen.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-md text-sm leading-relaxed text-muted",
						children: specimen.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 font-display text-2xl font-light",
						children: formatUsd(specimen.price)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap items-center gap-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: inBag,
							className: "pointer-events-auto min-h-11 text-xs uppercase tracking-widest text-accent disabled:opacity-50",
							onClick: () => add(specimen.id),
							children: inBag ? "Held" : "Reserve"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							hash: "collection",
							className: "pointer-events-auto min-h-11 text-xs uppercase tracking-widest text-muted hover:text-fg",
							children: "Vault"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-auto mt-10 flex gap-3 overflow-x-auto pb-1",
						children: specimens.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/studio",
							search: { id: s.id },
							"aria-label": s.name,
							className: cn("size-12 shrink-0 overflow-hidden rounded-full border", s.id === specimen.id ? "border-accent" : "border-border"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: s.image,
								alt: "",
								className: "size-full object-cover"
							})
						}, s.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-xs text-subtle",
						children: "Drag to orbit · Scroll to draw nearer"
					})
				]
			})]
		})]
	});
}
//#endregion
export { StudioPage as component };
