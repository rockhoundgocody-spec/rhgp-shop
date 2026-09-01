import { r as specimens } from "./specimens-CmOSF-U2.mjs";
import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { a as number, i as literal, n as array, o as object, r as email, s as string, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/place-order-DprlEYlD.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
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
var FORBIDDEN = /cardnumber|pan|cvc|cvv|cv2|password|ssn/i;
function rejectSensitivePayload(raw) {
	const blob = JSON.stringify(raw);
	if (FORBIDDEN.test(blob)) throw new Error("Payment payload rejected.");
	if (/\d{13,19}/.test(blob)) throw new Error("Card numbers are not accepted by this server.");
}
var placeOrder_createServerFn_handler = createServerRpc({
	id: "3be53a1eb906087ce35b18968f96ca9b7d173ef1986ece5d814eb7e65626ac67",
	name: "placeOrder",
	filename: "src/lib/place-order.ts"
}, (opts) => placeOrder.__executeServer(opts));
var placeOrder = createServerFn({ method: "POST" }).validator((input) => {
	const parsed = checkoutInputSchema.safeParse(input);
	if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Checkout data is invalid.");
	return parsed.data;
}).handler(placeOrder_createServerFn_handler, async ({ data }) => {
	rejectSensitivePayload(data);
	const unique = [...new Set(data.specimenIds)];
	if (unique.length !== data.specimenIds.length) throw new Error("Duplicate pieces are not allowed.");
	const lines = unique.map((id) => {
		const spec = specimens.find((s) => s.id === id);
		if (!spec) throw new Error("A selected piece is no longer available.");
		return {
			id: spec.id,
			name: spec.name,
			locality: spec.locality,
			price: spec.price
		};
	});
	const total = lines.reduce((sum, l) => sum + l.price, 0);
	if (data.paymentMethod === "card") {
		if (!data.card) throw new Error("Card token missing.");
	} else if (data.card) throw new Error("Unexpected card token.");
	const deposit = data.paymentMethod === "card" ? Math.round(total * .1) : 0;
	return {
		orderId: `RH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
		escrowRef: `ESC-${crypto.randomUUID().slice(0, 10).toUpperCase()}`,
		total,
		deposit,
		balance: total - deposit,
		paymentMethod: data.paymentMethod,
		card: data.card ? {
			brand: data.card.brand,
			last4: data.card.last4
		} : void 0,
		lines,
		email: data.buyer.email,
		name: data.buyer.name
	};
});
//#endregion
export { placeOrder_createServerFn_handler };
