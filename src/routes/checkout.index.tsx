import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Lock, ShieldCheck } from "lucide-react";
import { tokenizeCard } from "@/lib/card-token";
import { placeOrder } from "@/lib/place-order";
import { useCart } from "@/lib/cart-store";
import { formatUsd, specimenById } from "@/data/specimens";

export const Route = createFileRoute("/checkout/")({ component: CheckoutPage });

type Step = "review" | "identity" | "delivery" | "pay";

const field =
  "mt-1 h-11 w-full rounded-sm border border-border bg-elevated px-3 text-sm text-fg outline-none focus:border-accent";
const label = "block text-xs uppercase tracking-[0.1em] text-muted";

function CheckoutPage() {
  const navigate = useNavigate();
  const ids = useCart((s) => s.ids);
  const clear = useCart((s) => s.clear);
  const items = useMemo(
    () =>
      ids
        .map((id) => specimenById(id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [ids],
  );
  const total = items.reduce((sum, s) => sum + s.price, 0);

  const [step, setStep] = useState<Step>("review");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [postal, setPostal] = useState("");
  const [country, setCountry] = useState<"US" | "CA" | "GB" | "AU" | "DE" | "FR" | "JP">("US");
  const [method, setMethod] = useState<"wire" | "card">("wire");
  const [cardNumber, setCardNumber] = useState("");
  const [expMonth, setExpMonth] = useState("");
  const [expYear, setExpYear] = useState("");
  const [cvc, setCvc] = useState("");
  const [terms, setTerms] = useState(false);

  const deposit = method === "card" ? Math.round(total * 0.1) : 0;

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

    let card:
      | { token: string; brand: "visa" | "mastercard" | "amex" | "other"; last4: string; expMonth: number; expYear: number }
      | undefined;

    if (method === "card") {
      const tok = tokenizeCard({ number: cardNumber, expMonth, expYear, cvc });
      if (!tok.ok) {
        setError(tok.error);
        return;
      }
      card = tok.token;
    }

    setBusy(true);
    try {
      const receipt = await placeOrder({
        data: {
          specimenIds: items.map((s) => s.id),
          buyer: { name, email, phone },
          shipping: { line1, city, region, postal, country },
          paymentMethod: method,
          card,
          termsAccepted: true as const,
        },
      });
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

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <Link to="/" className="font-display text-xl text-fg no-underline">
            RockHound <span className="text-accent">Stop Shop</span>
          </Link>
          <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-moss">
            <Lock className="size-3.5" />
            Secure checkout
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="font-display text-4xl">Vault checkout</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          Prices are locked on our server. Card numbers are tokenized in your
          browser and never sent to Stop Shop.
        </p>

        <ol className="mt-8 grid grid-cols-4 gap-2 text-center text-[0.65rem] uppercase tracking-[0.12em] text-subtle">
          {(["review", "identity", "delivery", "pay"] as const).map((s) => (
            <li
              key={s}
              className={step === s ? "border-b border-accent pb-2 text-accent" : "border-b border-border pb-2"}
            >
              {s}
            </li>
          ))}
        </ol>

        {items.length === 0 ? (
          <p className="mt-12 text-sm text-muted">
            Your bag is empty.{" "}
            <Link to="/" className="text-accent">
              Return to the vault
            </Link>
            .
          </p>
        ) : null}

        {items.length > 0 && step === "review" ? (
          <section className="mt-10">
            <ul className="flex flex-col gap-4">
              {items.map((s) => (
                <li key={s.id} className="flex gap-4 border-b border-border pb-4">
                  <img src={s.image} alt="" className="size-20 rounded-sm object-cover" />
                  <div className="flex-1">
                    <p className="font-display text-xl">{s.name}</p>
                    <p className="text-sm text-moss">{s.locality}</p>
                  </div>
                  <p className="font-display text-lg text-accent">{formatUsd(s.price)}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.12em] text-muted">Server-priced total</span>
              <span className="font-display text-3xl text-accent">{formatUsd(total)}</span>
            </div>
            <button
              type="button"
              className="mt-8 flex min-h-11 w-full items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.14em] text-accent-fg"
              onClick={() => setStep("identity")}
            >
              Continue
            </button>
          </section>
        ) : null}

        {items.length > 0 && step === "identity" ? (
          <form
            className="mt-10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setStep("delivery");
            }}
          >
            <label className={label}>
              Full name
              <input required autoComplete="name" className={field} value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className={label}>
              Email
              <input required type="email" autoComplete="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className={label}>
              Phone
              <input required type="tel" autoComplete="tel" className={field} value={phone} onChange={(e) => setPhone(e.target.value)} />
            </label>
            <div className="flex gap-2 pt-4">
              <button type="button" className="flex min-h-11 flex-1 items-center justify-center rounded-sm border border-border text-xs uppercase tracking-[0.12em] text-muted" onClick={() => setStep("review")}>
                Back
              </button>
              <button type="submit" className="flex min-h-11 flex-1 items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.12em] text-accent-fg">
                Continue
              </button>
            </div>
          </form>
        ) : null}

        {items.length > 0 && step === "delivery" ? (
          <form
            className="mt-10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setStep("pay");
            }}
          >
            <label className={label}>
              Address
              <input required autoComplete="address-line1" className={field} value={line1} onChange={(e) => setLine1(e.target.value)} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className={label}>
                City
                <input required autoComplete="address-level2" className={field} value={city} onChange={(e) => setCity(e.target.value)} />
              </label>
              <label className={label}>
                Region
                <input required autoComplete="address-level1" className={field} value={region} onChange={(e) => setRegion(e.target.value)} />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className={label}>
                Postal
                <input required autoComplete="postal-code" className={field} value={postal} onChange={(e) => setPostal(e.target.value)} />
              </label>
              <label className={label}>
                Country
                <select className={field} value={country} onChange={(e) => setCountry(e.target.value as typeof country)}>
                  {["US", "CA", "GB", "AU", "DE", "FR", "JP"].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="text-xs leading-relaxed text-subtle">
              Insured, discreet shipping. Coordinates are used only to schedule this acquisition.
            </p>
            <div className="flex gap-2 pt-4">
              <button type="button" className="flex min-h-11 flex-1 items-center justify-center rounded-sm border border-border text-xs uppercase tracking-[0.12em] text-muted" onClick={() => setStep("identity")}>
                Back
              </button>
              <button type="submit" className="flex min-h-11 flex-1 items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.12em] text-accent-fg">
                Continue
              </button>
            </div>
          </form>
        ) : null}

        {items.length > 0 && step === "pay" ? (
          <form
            className="mt-10 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              void submit();
            }}
          >
            <div className="rounded-lg border border-border bg-surface p-4">
              <p className="flex items-center gap-2 text-sm text-fg">
                <ShieldCheck className="size-4 text-accent" />
                Vault escrow · same-origin · no PAN storage
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                High-dollar pieces settle by wire. Optional card covers a 10% hold only.
                Full card numbers are converted to a one-time token in this browser
                before anything is submitted.
              </p>
            </div>

            <fieldset className="space-y-2">
              <legend className={label}>Settlement</legend>
              <label className="flex min-h-11 items-center gap-3 rounded-sm border border-border px-3">
                <input type="radio" name="method" checked={method === "wire"} onChange={() => setMethod("wire")} />
                <span className="text-sm">Bank wire — full {formatUsd(total)}</span>
              </label>
              <label className="flex min-h-11 items-center gap-3 rounded-sm border border-border px-3">
                <input type="radio" name="method" checked={method === "card"} onChange={() => setMethod("card")} />
                <span className="text-sm">Card hold 10% — {formatUsd(deposit)}, remainder by wire</span>
              </label>
            </fieldset>

            {method === "card" ? (
              <div className="space-y-3 rounded-lg border border-border p-4">
                <p className="text-xs text-moss">Tokenized on-device. Card numbers never leave this browser.</p>
                <label className={label}>
                  Card number
                  <input
                    inputMode="numeric"
                    autoComplete="cc-number"
                    className={field}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <label className={label}>
                    MM
                    <input inputMode="numeric" autoComplete="cc-exp-month" className={field} value={expMonth} onChange={(e) => setExpMonth(e.target.value)} />
                  </label>
                  <label className={label}>
                    YYYY
                    <input inputMode="numeric" autoComplete="cc-exp-year" className={field} value={expYear} onChange={(e) => setExpYear(e.target.value)} />
                  </label>
                  <label className={label}>
                    CVC
                    <input inputMode="numeric" autoComplete="cc-csc" className={field} value={cvc} onChange={(e) => setCvc(e.target.value)} />
                  </label>
                </div>
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-muted">
                Encrypted wire instructions are sent to {email || "your email"} after this
                hold. We do not publish bank details on this page.
              </p>
            )}

            <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
              <input
                type="checkbox"
                className="mt-1 size-4 shrink-0"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
              />
              I confirm these unique specimens, accept a 48-hour escrow hold, and
              understand authenticity papers ship with the invoice. Deposits are
              applied to the acquisition.
            </label>

            {error ? <p className="text-sm text-moss">{error}</p> : null}

            <div className="flex gap-2">
              <button
                type="button"
                className="flex min-h-11 flex-1 items-center justify-center rounded-sm border border-border text-xs uppercase tracking-[0.12em] text-muted"
                onClick={() => setStep("delivery")}
              >
                Back
              </button>
              <button
                type="submit"
                disabled={busy}
                className="flex min-h-11 flex-1 items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.12em] text-accent-fg disabled:opacity-50"
              >
                {busy ? "Securing hold…" : "Place secure hold"}
              </button>
            </div>
          </form>
        ) : null}
      </main>
    </div>
  );
}
