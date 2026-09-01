import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as formatUsd } from "./specimens-CmOSF-U2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout.complete-CL1lecUo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CompletePage() {
	const [receipt, setReceipt] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		try {
			const raw = sessionStorage.getItem("rh-stop-shop-receipt");
			if (raw) setReceipt(JSON.parse(raw));
		} catch {
			setReceipt(null);
		}
	}, []);
	if (!receipt) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-lg px-5 py-20 text-center text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-3xl",
			children: "No receipt on this device"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			className: "mt-6 inline-block text-accent",
			children: "Return to the vault"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-bg px-5 py-16 text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-[0.16em] text-accent",
					children: "Hold confirmed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl",
					children: "Escrow is live"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm leading-relaxed text-muted",
					children: [
						receipt.name.split(" ")[0],
						", order ",
						receipt.orderId,
						" is on a 48-hour vault hold. Confirmation goes to ",
						receipt.email,
						". Reference ",
						receipt.escrowRef,
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 space-y-2 border-y border-border py-5",
					children: receipt.lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: l.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent",
							children: formatUsd(l.price)
						})]
					}, l.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 flex justify-between font-display text-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent",
						children: formatUsd(receipt.total)
					})]
				}),
				receipt.paymentMethod === "card" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						receipt.card?.brand,
						" ending ",
						receipt.card?.last4,
						" authorized",
						" ",
						formatUsd(receipt.deposit),
						". Balance ",
						formatUsd(receipt.balance),
						" by wire."
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "Wire instructions will arrive by encrypted email. We never show bank details in the browser."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "mt-10 flex min-h-11 items-center justify-center rounded-sm border border-accent text-xs uppercase tracking-[0.14em] text-accent",
					children: "Return to the vault"
				})
			]
		})
	});
}
//#endregion
export { CompletePage as component };
