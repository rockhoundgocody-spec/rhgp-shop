import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { formatUsd } from "@/data/specimens";

export const Route = createFileRoute("/checkout/complete")({
  component: CompletePage,
});

type Receipt = {
  orderId: string;
  escrowRef: string;
  total: number;
  deposit: number;
  balance: number;
  paymentMethod: "wire" | "card";
  card?: { brand: string; last4: string };
  lines: { id: string; name: string; price: number }[];
  email: string;
  name: string;
};

function CompletePage() {
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("rh-stop-shop-receipt");
      if (raw) setReceipt(JSON.parse(raw) as Receipt);
    } catch {
      setReceipt(null);
    }
  }, []);

  if (!receipt) {
    return (
      <main className="mx-auto max-w-lg px-5 py-20 text-center text-fg">
        <p className="font-display text-3xl">No receipt on this device</p>
        <Link to="/" className="mt-6 inline-block text-accent">
          Return to the vault
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg px-5 py-16 text-fg">
      <div className="mx-auto max-w-lg">
      <p className="text-xs uppercase tracking-[0.16em] text-accent">Hold confirmed</p>
      <h1 className="mt-2 font-display text-4xl">Escrow is live</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        {receipt.name.split(" ")[0]}, order {receipt.orderId} is on a 48-hour
        vault hold. Confirmation goes to {receipt.email}. Reference {receipt.escrowRef}.
      </p>
      <ul className="mt-8 space-y-2 border-y border-border py-5">
        {receipt.lines.map((l) => (
          <li key={l.id} className="flex justify-between text-sm">
            <span>{l.name}</span>
            <span className="text-accent">{formatUsd(l.price)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between font-display text-xl">
        <span>Total</span>
        <span className="text-accent">{formatUsd(receipt.total)}</span>
      </p>
      {receipt.paymentMethod === "card" ? (
        <p className="mt-3 text-sm text-muted">
          {receipt.card?.brand} ending {receipt.card?.last4} authorized{" "}
          {formatUsd(receipt.deposit)}. Balance {formatUsd(receipt.balance)} by wire.
        </p>
      ) : (
        <p className="mt-3 text-sm text-muted">
          Wire instructions will arrive by encrypted email. We never show bank
          details in the browser.
        </p>
      )}
      <Link
        to="/"
        className="mt-10 flex min-h-11 items-center justify-center rounded-sm border border-accent text-xs uppercase tracking-[0.14em] text-accent"
      >
        Return to the vault
      </Link>
      </div>
    </main>
  );
}
