import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { _ as Link, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as specimenById, t as formatUsd } from "./specimens-CmOSF-U2.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { t as useCart } from "./cart-store-B3zIzeol.mjs";
import { a as number, i as literal, n as array, o as object, r as email, s as string, t as _enum } from "../_libs/zod.mjs";
import { a as ShieldCheck, u as Lock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout.index-DRW-tbCW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function luhn(num) {
	let sum = 0;
	let alt = false;
	for (let i = num.length - 1; i >= 0; i--) {
		let n = Number(num[i]);
		if (alt) {
			n *= 2;
			if (n > 9) n -= 9;
		}
		sum += n;
		alt = !alt;
	}
	return sum % 10 === 0;
}
function detectBrand(digits) {
	if (/^4/.test(digits)) return "visa";
	if (/^3[47]/.test(digits)) return "amex";
	if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return "mastercard";
	return "other";
}
function tokenizeCard(input) {
	const digits = input.number.replace(/\D/g, "");
	const month = Number(input.expMonth);
	const yearRaw = Number(input.expYear);
	const year = yearRaw < 100 ? 2e3 + yearRaw : yearRaw;
	const cvc = input.cvc.replace(/\D/g, "");
	const brand = detectBrand(digits);
	const needLen = brand === "amex" ? 15 : 16;
	const needCvc = brand === "amex" ? 4 : 3;
	if (digits.length !== needLen || !luhn(digits)) return {
		ok: false,
		error: "Card number is not valid."
	};
	if (!Number.isInteger(month) || month < 1 || month > 12) return {
		ok: false,
		error: "Expiry month is not valid."
	};
	const now = /* @__PURE__ */ new Date();
	const exp = new Date(year, month - 1, 1);
	if (Number.isNaN(exp.getTime()) || year < now.getFullYear() || year === now.getFullYear() && month < now.getMonth() + 1) return {
		ok: false,
		error: "Card is expired."
	};
	if (cvc.length !== needCvc) return {
		ok: false,
		error: "Security code is not valid."
	};
	return {
		ok: true,
		token: {
			token: `vt_${crypto.randomUUID()}`,
			brand,
			last4: digits.slice(-4),
			expMonth: month,
			expYear: year
		}
	};
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var cardTokenSchema = object({
	token: string().regex(/^vt_[0-9a-f-]{8,}$/i),
	brand: _enum([
		"visa",
		"mastercard",
		"amex",
		"other"
	]),
	last4: string().regex(/^\d{4}$/),
	expMonth: number().int().min(1).max(12),
	expYear: number().int().min(2026).max(2040)
});
var checkoutInputSchema = object({
	specimenIds: array(string().min(1)).min(1).max(12),
	buyer: object({
		name: string().trim().min(2).max(80),
		email: email().max(120),
		phone: string().trim().min(7).max(24)
	}),
	shipping: object({
		line1: string().trim().min(3).max(100),
		city: string().trim().min(2).max(60),
		region: string().trim().min(2).max(40),
		postal: string().trim().min(3).max(16),
		country: _enum([
			"US",
			"CA",
			"GB",
			"AU",
			"DE",
			"FR",
			"JP"
		])
	}),
	paymentMethod: _enum(["wire", "card"]),
	card: cardTokenSchema.optional(),
	termsAccepted: literal(true)
});
var placeOrder = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = checkoutInputSchema.safeParse(input);
	if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Checkout data is invalid.");
	return parsed.data;
}).handler(createSsrRpc("3be53a1eb906087ce35b18968f96ca9b7d173ef1986ece5d814eb7e65626ac67"));
var field = "mt-1 h-11 w-full rounded-sm border border-border bg-elevated px-3 text-sm text-fg outline-none focus:border-accent";
var label = "block text-xs uppercase tracking-[0.1em] text-muted";
function CheckoutPage() {
	const navigate = useNavigate();
	const ids = useCart((s) => s.ids);
	const clear = useCart((s) => s.clear);
	const items = (0, import_react.useMemo)(() => ids.map((id) => specimenById(id)).filter((s) => Boolean(s)), [ids]);
	const total = items.reduce((sum, s) => sum + s.price, 0);
	const [step, setStep] = (0, import_react.useState)("review");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [line1, setLine1] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("");
	const [region, setRegion] = (0, import_react.useState)("");
	const [postal, setPostal] = (0, import_react.useState)("");
	const [country, setCountry] = (0, import_react.useState)("US");
	const [method, setMethod] = (0, import_react.useState)("wire");
	const [cardNumber, setCardNumber] = (0, import_react.useState)("");
	const [expMonth, setExpMonth] = (0, import_react.useState)("");
	const [expYear, setExpYear] = (0, import_react.useState)("");
	const [cvc, setCvc] = (0, import_react.useState)("");
	const [terms, setTerms] = (0, import_react.useState)(false);
	const deposit = method === "card" ? Math.round(total * .1) : 0;
	async function submit() {
		setError(null);
		if (!terms) {
			setError("Accept the acquisition terms to continue.");
			return;
		}
		if (items.length === 0) {
			setError("Your bag is empty.");
			return;
		}
		let card;
		if (method === "card") {
			const tok = tokenizeCard({
				number: cardNumber,
				expMonth,
				expYear,
				cvc
			});
			if (!tok.ok) {
				setError(tok.error);
				return;
			}
			card = tok.token;
		}
		setBusy(true);
		try {
			const receipt = await placeOrder({ data: {
				specimenIds: items.map((s) => s.id),
				buyer: {
					name,
					email,
					phone
				},
				shipping: {
					line1,
					city,
					region,
					postal,
					country
				},
				paymentMethod: method,
				card,
				termsAccepted: true
			} });
			sessionStorage.setItem("rh-stop-shop-receipt", JSON.stringify(receipt));
			setCardNumber("");
			setCvc("");
			clear();
			await navigate({ to: "/checkout/complete" });
		} catch (e) {
			setError(e instanceof Error ? e.message : "Checkout could not be completed.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-3xl items-center justify-between px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "font-display text-xl text-fg no-underline",
					children: ["RockHound ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent",
						children: "Stop Shop"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-moss",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3.5" }), "Secure checkout"]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-3xl px-5 py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl",
					children: "Vault checkout"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-xl text-sm leading-relaxed text-muted",
					children: "Prices are locked on our server. Card numbers are tokenized in your browser and never sent to Stop Shop."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-8 grid grid-cols-4 gap-2 text-center text-[0.65rem] uppercase tracking-[0.12em] text-subtle",
					children: [
						"review",
						"identity",
						"delivery",
						"pay"
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: step === s ? "border-b border-accent pb-2 text-accent" : "border-b border-border pb-2",
						children: s
					}, s))
				}),
				items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-12 text-sm text-muted",
					children: [
						"Your bag is empty.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "text-accent",
							children: "Return to the vault"
						}),
						"."
					]
				}) : null,
				items.length > 0 && step === "review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "flex flex-col gap-4",
							children: items.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-4 border-b border-border pb-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: s.image,
										alt: "",
										className: "size-20 rounded-sm object-cover"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-xl",
											children: s.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-moss",
											children: s.locality
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg text-accent",
										children: formatUsd(s.price)
									})
								]
							}, s.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex items-baseline justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs uppercase tracking-[0.12em] text-muted",
								children: "Server-priced total"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-3xl text-accent",
								children: formatUsd(total)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-8 flex min-h-11 w-full items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.14em] text-accent-fg",
							onClick: () => setStep("identity"),
							children: "Continue"
						})
					]
				}) : null,
				items.length > 0 && step === "identity" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-10 space-y-4",
					onSubmit: (e) => {
						e.preventDefault();
						setStep("delivery");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: label,
							children: ["Full name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								autoComplete: "name",
								className: field,
								value: name,
								onChange: (e) => setName(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: label,
							children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								type: "email",
								autoComplete: "email",
								className: field,
								value: email,
								onChange: (e) => setEmail(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: label,
							children: ["Phone", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								type: "tel",
								autoComplete: "tel",
								className: field,
								value: phone,
								onChange: (e) => setPhone(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "flex min-h-11 flex-1 items-center justify-center rounded-sm border border-border text-xs uppercase tracking-[0.12em] text-muted",
								onClick: () => setStep("review"),
								children: "Back"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "flex min-h-11 flex-1 items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.12em] text-accent-fg",
								children: "Continue"
							})]
						})
					]
				}) : null,
				items.length > 0 && step === "delivery" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-10 space-y-4",
					onSubmit: (e) => {
						e.preventDefault();
						setStep("pay");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: label,
							children: ["Address", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								autoComplete: "address-line1",
								className: field,
								value: line1,
								onChange: (e) => setLine1(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: label,
								children: ["City", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									autoComplete: "address-level2",
									className: field,
									value: city,
									onChange: (e) => setCity(e.target.value)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: label,
								children: ["Region", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									autoComplete: "address-level1",
									className: field,
									value: region,
									onChange: (e) => setRegion(e.target.value)
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: label,
								children: ["Postal", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									autoComplete: "postal-code",
									className: field,
									value: postal,
									onChange: (e) => setPostal(e.target.value)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: label,
								children: ["Country", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: field,
									value: country,
									onChange: (e) => setCountry(e.target.value),
									children: [
										"US",
										"CA",
										"GB",
										"AU",
										"DE",
										"FR",
										"JP"
									].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: c
									}, c))
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-subtle",
							children: "Insured, discreet shipping. Coordinates are used only to schedule this acquisition."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "flex min-h-11 flex-1 items-center justify-center rounded-sm border border-border text-xs uppercase tracking-[0.12em] text-muted",
								onClick: () => setStep("identity"),
								children: "Back"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "flex min-h-11 flex-1 items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.12em] text-accent-fg",
								children: "Continue"
							})]
						})
					]
				}) : null,
				items.length > 0 && step === "pay" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-10 space-y-5",
					onSubmit: (e) => {
						e.preventDefault();
						submit();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-border bg-surface p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2 text-sm text-fg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 text-accent" }), "Vault escrow · same-origin · no PAN storage"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs leading-relaxed text-muted",
								children: "High-dollar pieces settle by wire. Optional card covers a 10% hold only. Full card numbers are converted to a one-time token in this browser before anything is submitted."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: label,
									children: "Settlement"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex min-h-11 items-center gap-3 rounded-sm border border-border px-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "radio",
										name: "method",
										checked: method === "wire",
										onChange: () => setMethod("wire")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm",
										children: ["Bank wire — full ", formatUsd(total)]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex min-h-11 items-center gap-3 rounded-sm border border-border px-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "radio",
										name: "method",
										checked: method === "card",
										onChange: () => setMethod("card")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm",
										children: [
											"Card hold 10% — ",
											formatUsd(deposit),
											", remainder by wire"
										]
									})]
								})
							]
						}),
						method === "card" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-lg border border-border p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-moss",
									children: "Tokenized on-device. Card numbers never leave this browser."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: label,
									children: ["Card number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										inputMode: "numeric",
										autoComplete: "cc-number",
										className: field,
										value: cardNumber,
										onChange: (e) => setCardNumber(e.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: label,
											children: ["MM", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												inputMode: "numeric",
												autoComplete: "cc-exp-month",
												className: field,
												value: expMonth,
												onChange: (e) => setExpMonth(e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: label,
											children: ["YYYY", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												inputMode: "numeric",
												autoComplete: "cc-exp-year",
												className: field,
												value: expYear,
												onChange: (e) => setExpYear(e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: label,
											children: ["CVC", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												inputMode: "numeric",
												autoComplete: "cc-csc",
												className: field,
												value: cvc,
												onChange: (e) => setCvc(e.target.value)
											})]
										})
									]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm leading-relaxed text-muted",
							children: [
								"Encrypted wire instructions are sent to ",
								email || "your email",
								" after this hold. We do not publish bank details on this page."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-3 text-sm leading-relaxed text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								className: "mt-1 size-4 shrink-0",
								checked: terms,
								onChange: (e) => setTerms(e.target.checked)
							}), "I confirm these unique specimens, accept a 48-hour escrow hold, and understand authenticity papers ship with the invoice. Deposits are applied to the acquisition."]
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-moss",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "flex min-h-11 flex-1 items-center justify-center rounded-sm border border-border text-xs uppercase tracking-[0.12em] text-muted",
								onClick: () => setStep("delivery"),
								children: "Back"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: busy,
								className: "flex min-h-11 flex-1 items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.12em] text-accent-fg disabled:opacity-50",
								children: busy ? "Securing hold…" : "Place secure hold"
							})]
						})
					]
				}) : null
			]
		})]
	});
}
//#endregion
export { CheckoutPage as component };
