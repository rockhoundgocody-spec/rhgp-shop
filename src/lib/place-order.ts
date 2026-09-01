import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { specimens } from "@/data/specimens";

const cardTokenSchema = z.object({
  token: z.string().regex(/^vt_[0-9a-f-]{8,}$/i),
  brand: z.enum(["visa", "mastercard", "amex", "other"]),
  last4: z.string().regex(/^\d{4}$/),
  expMonth: z.number().int().min(1).max(12),
  expYear: z.number().int().min(2026).max(2040),
});

export const checkoutInputSchema = z.object({
  specimenIds: z.array(z.string().min(1)).min(1).max(12),
  buyer: z.object({
    name: z.string().trim().min(2).max(80),
    email: z.email().max(120),
    phone: z.string().trim().min(7).max(24),
  }),
  shipping: z.object({
    line1: z.string().trim().min(3).max(100),
    city: z.string().trim().min(2).max(60),
    region: z.string().trim().min(2).max(40),
    postal: z.string().trim().min(3).max(16),
    country: z.enum(["US", "CA", "GB", "AU", "DE", "FR", "JP"]),
  }),
  paymentMethod: z.enum(["wire", "card"]),
  card: cardTokenSchema.optional(),
  termsAccepted: z.literal(true),
});

export type CheckoutInput = z.infer<typeof checkoutInputSchema>;

const FORBIDDEN = /cardnumber|pan|cvc|cvv|cv2|password|ssn/i;

function rejectSensitivePayload(raw: unknown) {
  const blob = JSON.stringify(raw);
  if (FORBIDDEN.test(blob)) {
    throw new Error("Payment payload rejected.");
  }
  if (/\d{13,19}/.test(blob)) {
    throw new Error("Card numbers are not accepted by this server.");
  }
}

export const placeOrder = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = checkoutInputSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message ?? "Checkout data is invalid.");
    }
    return parsed.data;
  })
  .handler(async ({ data }) => {
    rejectSensitivePayload(data);

    const unique = [...new Set(data.specimenIds)];
    if (unique.length !== data.specimenIds.length) {
      throw new Error("Duplicate pieces are not allowed.");
    }

    const lines = unique.map((id) => {
      const spec = specimens.find((s) => s.id === id);
      if (!spec) throw new Error("A selected piece is no longer available.");
      return { id: spec.id, name: spec.name, locality: spec.locality, price: spec.price };
    });

    const total = lines.reduce((sum, l) => sum + l.price, 0);
    if (data.paymentMethod === "card") {
      if (!data.card) throw new Error("Card token missing.");
    } else if (data.card) {
      throw new Error("Unexpected card token.");
    }

    const deposit = data.paymentMethod === "card" ? Math.round(total * 0.1) : 0;
    const orderId = `RH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const escrowRef = `ESC-${crypto.randomUUID().slice(0, 10).toUpperCase()}`;

    return {
      orderId,
      escrowRef,
      total,
      deposit,
      balance: total - deposit,
      paymentMethod: data.paymentMethod,
      card: data.card
        ? { brand: data.card.brand, last4: data.card.last4 }
        : undefined,
      lines,
      email: data.buyer.email,
      name: data.buyer.name,
    };
  });
