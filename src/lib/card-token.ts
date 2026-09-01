/** Client-only card tokenization. PAN and CVC never leave the device. */

export type CardToken = {
  token: string;
  brand: "visa" | "mastercard" | "amex" | "other";
  last4: string;
  expMonth: number;
  expYear: number;
};

function luhn(num: string) {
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

export function detectBrand(digits: string): CardToken["brand"] {
  if (/^4/.test(digits)) return "visa";
  if (/^3[47]/.test(digits)) return "amex";
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return "mastercard";
  return "other";
}

export function tokenizeCard(input: {
  number: string;
  expMonth: string;
  expYear: string;
  cvc: string;
}): { ok: true; token: CardToken } | { ok: false; error: string } {
  const digits = input.number.replace(/\D/g, "");
  const month = Number(input.expMonth);
  const yearRaw = Number(input.expYear);
  const year = yearRaw < 100 ? 2000 + yearRaw : yearRaw;
  const cvc = input.cvc.replace(/\D/g, "");
  const brand = detectBrand(digits);
  const needLen = brand === "amex" ? 15 : 16;
  const needCvc = brand === "amex" ? 4 : 3;

  if (digits.length !== needLen || !luhn(digits)) {
    return { ok: false, error: "Card number is not valid." };
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return { ok: false, error: "Expiry month is not valid." };
  }
  const now = new Date();
  const exp = new Date(year, month - 1, 1);
  if (Number.isNaN(exp.getTime()) || year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)) {
    return { ok: false, error: "Card is expired." };
  }
  if (cvc.length !== needCvc) {
    return { ok: false, error: "Security code is not valid." };
  }

  return {
    ok: true,
    token: {
      token: `vt_${crypto.randomUUID()}`,
      brand,
      last4: digits.slice(-4),
      expMonth: month,
      expYear: year,
    },
  };
}
