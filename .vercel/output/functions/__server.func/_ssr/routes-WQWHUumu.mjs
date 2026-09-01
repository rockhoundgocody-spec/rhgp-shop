import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as specimenById, r as specimens, t as formatUsd } from "./specimens-CmOSF-U2.mjs";
import { t as useCart } from "./cart-store-B3zIzeol.mjs";
import { i as ShoppingBag, l as MessageCircle, o as Send, t as X } from "../_libs/lucide-react.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as RippleCanvas } from "./ripple-canvas-IJkcTMtE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-WQWHUumu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function replyFor(text) {
	const lower = text.toLowerCase();
	if (lower.includes("price") || lower.includes("cost") || lower.includes("how much")) return "All prices are firm and reflect current private-market valuations for museum-grade pieces. Figures are listed on each card. Payment terms are arranged confidentially.";
	if (lower.includes("view") || lower.includes("see") || lower.includes("visit")) return "Private viewings are by appointment in secure locations. Share a city or preferred dates and we will coordinate discreetly.";
	if (lower.includes("provenance") || lower.includes("history") || lower.includes("origin")) return "Every specimen ships with documented provenance, collection history where available, and an authenticity guarantee. Full packets follow a serious inquiry.";
	if (lower.includes("bulk") || lower.includes("wholesale") || lower.includes("lot")) return "Stop Shop does not offer bulk or wholesale material. We exist for high-dollar, singular specimens. Field tools live in the sister app, RockHound-Go.";
	if (lower.includes("go") || lower.includes("sister") || lower.includes("rockhound-go")) return "RockHound-Go is the field companion for discovery and everyday collecting. Stop Shop is the vault for pieces that stop you in your tracks.";
	if (lower.includes("cart") || lower.includes("bag") || lower.includes("checkout") || lower.includes("buy") || lower.includes("purchase")) return "Open the bag, then Secure checkout. Review, identity, insured shipping, then wire or a 10% on-device card hold. Card numbers are tokenized in the browser and never stored.";
	if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) return "Hello. How may I assist you with the collection today?";
	return "Thank you. A specialist follows up within 24 hours on serious inquiries. Ask about a specimen, locality, or a private viewing anytime.";
}
function AssistantPanel({ open, onOpenChange, seed }) {
	const [messages, setMessages] = (0, import_react.useState)([{
		role: "bot",
		text: "Welcome to RockHound-Stop Shop. Ask about any specimen, provenance, or a private viewing."
	}]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const endRef = (0, import_react.useRef)(null);
	const seeded = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!seed || seeded.current === seed) return;
		seeded.current = seed;
		setMessages((prev) => [...prev, {
			role: "bot",
			text: `You are inquiring about the ${seed}. This is a high-dollar, one-of-a-kind piece from the vault. Provenance, comparables, or a private viewing?`
		}]);
	}, [seed]);
	(0, import_react.useEffect)(() => {
		endRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages, open]);
	function send() {
		const text = draft.trim();
		if (!text) return;
		setDraft("");
		setMessages((prev) => [...prev, {
			role: "user",
			text
		}]);
		window.setTimeout(() => {
			setMessages((prev) => [...prev, {
				role: "bot",
				text: replyFor(text)
			}]);
		}, 450);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": "Open assistant",
		onClick: () => onOpenChange(!open),
		className: "fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full border border-border bg-elevated text-accent shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-transform duration-150 ease-out hover:scale-[1.04] active:scale-[0.98]",
		children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-5" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("fixed bottom-24 right-5 z-40 flex w-[min(340px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-border bg-elevated shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-opacity duration-200", open ? "opacity-100" : "pointer-events-none opacity-0"),
		role: "dialog",
		"aria-label": "Stop Shop assistant",
		"aria-hidden": !open,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-border px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-lg text-fg",
					children: "Stop Shop Assistant"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-wide text-moss",
					children: "Help at will"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close assistant",
					onClick: () => onOpenChange(false),
					className: "flex size-11 items-center justify-center text-muted hover:text-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex max-h-64 flex-col gap-2 overflow-y-auto p-3",
				children: [messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("max-w-[85%] rounded-md px-3 py-2 text-sm leading-relaxed", m.role === "bot" ? "self-start bg-surface text-fg" : "self-end bg-accent/15 text-fg"),
					children: m.text
				}, `${m.role}-${i}`)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex gap-2 border-t border-border p-3",
				onSubmit: (e) => {
					e.preventDefault();
					send();
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft,
					onChange: (e) => setDraft(e.target.value),
					placeholder: "Ask about a specimen",
					className: "h-11 min-w-0 flex-1 rounded-sm border border-border bg-surface px-3 text-sm text-fg outline-none placeholder:text-subtle focus:border-accent"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					"aria-label": "Send",
					className: "flex size-11 shrink-0 items-center justify-center rounded-sm bg-accent text-accent-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
				})]
			})
		]
	})] });
}
function CartDrawer() {
	const ids = useCart((s) => s.ids);
	const remove = useCart((s) => s.remove);
	const [open, setOpen] = (0, import_react.useState)(false);
	const items = ids.map((id) => specimenById(id)).filter((s) => Boolean(s));
	const total = items.reduce((sum, s) => sum + s.price, 0);
	function close() {
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-label": `Shopping bag, ${ids.length} pieces`,
		onClick: () => {
			setOpen(true);
		},
		className: "relative flex size-11 items-center justify-center text-fg hover:text-accent",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
			className: "size-5",
			strokeWidth: 1.5
		}), ids.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute right-1 top-1 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.6rem] font-medium text-accent-fg",
			children: ids.length
		}) : null]
	}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": "Close bag",
		className: "fixed inset-0 z-50 bg-bg/60",
		onClick: close
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-surface",
		role: "dialog",
		"aria-label": "Shopping bag",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-border px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl font-light",
					children: "Hold"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-widest text-muted",
					children: "One of a kind"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close",
					onClick: close,
					className: "flex size-11 items-center justify-center text-muted hover:text-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto px-5 py-4",
				children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-12 text-center text-sm text-muted",
					children: "Your hold is empty. Reserve a unique specimen from the vault."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-4",
					children: items.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: s.image,
							alt: "",
							className: "size-20 shrink-0 rounded-sm object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg leading-tight",
									children: s.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-moss",
									children: s.locality
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-display text-accent",
									children: formatUsd(s.price)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "mt-1 min-h-11 text-xs uppercase tracking-[0.1em] text-subtle hover:text-fg",
									onClick: () => remove(s.id),
									children: "Remove"
								})
							]
						})]
					}, s.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-[0.12em] text-muted",
						children: "Total"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-2xl text-accent",
						children: formatUsd(total)
					})]
				}), items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: true,
					className: "flex min-h-11 w-full items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.14em] text-accent-fg disabled:opacity-40",
					children: "Secure checkout"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/checkout",
					onClick: close,
					className: "flex min-h-11 w-full items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.14em] text-accent-fg",
					children: "Secure checkout"
				})]
			})
		]
	})] }) : null] });
}
function Home() {
	const [assistantOpen, setAssistantOpen] = (0, import_react.useState)(false);
	const [seed, setSeed] = (0, import_react.useState)(null);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const add = useCart((s) => s.add);
	const has = useCart((s) => s.has);
	const ids = useCart((s) => s.ids);
	const featured = specimens[0];
	const rest = specimens.slice(1);
	function inquire(name) {
		setSeed(name);
		setAssistantOpen(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "fixed top-0 z-30 w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#top",
							className: "text-fg no-underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-display text-lg font-light tracking-wide",
								children: "RockHound"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs uppercase tracking-widest text-muted",
								children: "Stop Shop"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden items-center gap-10 text-xs uppercase tracking-widest text-muted md:flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#collection",
									className: "hover:text-fg",
									children: "Collection"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/studio",
									search: { id: "tourmaline" },
									className: "hover:text-fg",
									children: "Studio"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "hover:text-fg",
									onClick: () => inquire("the vault"),
									children: "Inquiry"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "flex size-11 items-center justify-center md:hidden",
								"aria-label": "Menu",
								onClick: () => setMenuOpen((v) => !v),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex flex-col gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px w-5 bg-fg" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px w-5 bg-fg" })]
								})
							})]
						})
					]
				}), menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "border-t border-border bg-bg/90 px-6 py-3 md:hidden",
					children: [[["#collection", "Collection"], ["/studio", "Studio"]].map(([href, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href,
						className: "flex min-h-11 items-center text-sm text-muted",
						onClick: () => setMenuOpen(false),
						children: label
					}, href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "flex min-h-11 items-center text-sm text-muted",
						onClick: () => {
							setMenuOpen(false);
							inquire("the vault");
						},
						children: "Inquiry"
					})]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative min-h-screen overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RippleCanvas, { params: {
								viscosity: 42,
								strength: 90,
								mapId: "ink",
								rain: false,
								quiet: true
							} }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-bg/40" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pointer-events-none relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pb-20 pt-28 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-8 text-xs uppercase tracking-widest text-muted",
										children: "Private vault · By appointment"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "max-w-4xl font-display text-5xl font-light italic leading-none text-fg md:text-8xl",
										children: "Only the rare."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-8 max-w-md font-display text-xl font-light leading-relaxed text-muted",
										children: "Singular mineral specimens of museum caliber. Never bulk. Never ordinary."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#collection",
										className: "pointer-events-auto mt-12 text-xs uppercase tracking-widest text-accent hover:text-fg",
										children: "The collection"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "collection",
						className: "bg-bg px-6 pb-28 pt-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto mb-20 max-w-xl text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs uppercase tracking-widest text-muted",
									children: "Current offering"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-4 font-display text-4xl font-light italic md:text-5xl",
									children: "Six pieces. One of each."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "mx-auto mb-28 flex max-w-4xl flex-col items-center gap-12 md:flex-row md:items-center md:justify-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/studio",
									search: { id: featured.id },
									className: "block size-64 shrink-0 overflow-hidden rounded-full border border-border md:size-80",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: featured.image,
										alt: featured.name,
										className: "size-full object-cover"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-sm text-center md:text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs uppercase tracking-widest text-muted",
											children: featured.locality
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-3 font-display text-4xl font-light",
											children: featured.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-4 text-sm leading-relaxed text-muted",
											children: featured.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-6 font-display text-2xl font-light",
											children: formatUsd(featured.price)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-6 flex flex-wrap items-center justify-center gap-6 md:justify-start",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: has(featured.id),
												className: "min-h-11 text-xs uppercase tracking-widest text-accent disabled:opacity-50",
												onClick: () => add(featured.id),
												children: has(featured.id) ? "Held" : "Reserve"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/studio",
												search: { id: featured.id },
												className: "min-h-11 text-xs uppercase tracking-widest text-muted hover:text-fg",
												children: "Studio"
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto flex max-w-5xl flex-wrap items-start justify-center gap-x-12 gap-y-16",
								children: rest.map((s) => {
									const inBag = has(s.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "w-44 text-center sm:w-52",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/studio",
												search: { id: s.id },
												className: "mx-auto block size-44 overflow-hidden rounded-full border border-border sm:size-52",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: s.image,
													alt: s.name,
													className: "size-full object-cover"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "mt-5 font-display text-xl font-light",
												children: s.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs uppercase tracking-widest text-muted",
												children: s.locality
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 font-display text-lg font-light",
												children: formatUsd(s.price)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-3 flex justify-center gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: inBag,
													className: "min-h-11 text-xs uppercase tracking-widest text-accent disabled:opacity-50",
													onClick: () => add(s.id),
													children: inBag ? "Held" : "Reserve"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/studio",
													search: { id: s.id },
													className: "flex min-h-11 items-center text-xs uppercase tracking-widest text-muted hover:text-fg",
													children: "Studio"
												})]
											})
										]
									}, s.id);
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "philosophy",
						className: "mx-auto max-w-3xl px-6 py-28 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl font-light italic leading-snug text-fg md:text-4xl",
							children: "Where the field ends, the exceptional begins."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-10 max-w-lg text-sm leading-relaxed text-muted",
							children: "RockHound-Go is the hunt. Stop Shop is the vault. We hold only high-dollar, one-of-a-kind specimens — documented, insured, and offered privately. No lots. No wholesale. Help at will."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "px-6 pb-28 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-widest text-muted",
								children: ids.length > 0 ? "A hold is open" : "Private inquiry"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-4xl font-light italic",
								children: "By appointment"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted",
								children: "Reserve a unique piece. A specialist sends provenance papers and a private invoice. Forty-eight hours. Discreet shipping worldwide."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-10 min-h-11 text-xs uppercase tracking-widest text-accent hover:text-fg",
								onClick: () => inquire("the vault"),
								children: "Speak with the house"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-border px-6 py-12 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl font-light",
						children: "RockHound Stop Shop"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs uppercase tracking-widest text-muted",
						children: "Luxury specimens · Not by bulk"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "mt-8 flex flex-wrap justify-center gap-8 text-xs uppercase tracking-widest text-subtle",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/studio",
								search: { id: "tourmaline" },
								className: "hover:text-fg",
								children: "Studio"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/flow",
								className: "hover:text-fg",
								children: "Field"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/ripple",
								className: "hover:text-fg",
								children: "Ripple"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 text-xs text-subtle",
						children: "Sister to RockHound-Go"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssistantPanel, {
				open: assistantOpen,
				onOpenChange: setAssistantOpen,
				seed
			})
		]
	});
}
//#endregion
export { Home as component };
