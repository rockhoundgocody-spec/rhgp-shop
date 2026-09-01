import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShoppingBag, X } from "lucide-react";
import { formatUsd, specimenById } from "@/data/specimens";
import { useCart } from "@/lib/cart-store";

export function CartDrawer() {
  const ids = useCart((s) => s.ids);
  const remove = useCart((s) => s.remove);
  const [open, setOpen] = useState(false);

  const items = ids
    .map((id) => specimenById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const total = items.reduce((sum, s) => sum + s.price, 0);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        aria-label={`Shopping bag, ${ids.length} pieces`}
        onClick={() => {
          setOpen(true);
        }}
        className="relative flex size-11 items-center justify-center text-fg hover:text-accent"
      >
        <ShoppingBag className="size-5" strokeWidth={1.5} />
        {ids.length > 0 ? (
          <span className="absolute right-1 top-1 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.6rem] font-medium text-accent-fg">
            {ids.length}
          </span>
        ) : null}
      </button>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close bag"
            className="fixed inset-0 z-50 bg-bg/60"
            onClick={close}
          />
          <aside
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-surface"
            role="dialog"
            aria-label="Shopping bag"
          >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="font-display text-2xl font-light">Hold</p>
            <p className="text-xs uppercase tracking-widest text-muted">
              One of a kind
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="flex size-11 items-center justify-center text-muted hover:text-fg"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted">
                  Your hold is empty. Reserve a unique specimen from the vault.
                </p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {items.map((s) => (
                    <li key={s.id} className="flex gap-3">
                      <img
                        src={s.image}
                        alt=""
                        className="size-20 shrink-0 rounded-sm object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-lg leading-tight">{s.name}</p>
                        <p className="text-xs text-moss">{s.locality}</p>
                        <p className="mt-1 font-display text-accent">{formatUsd(s.price)}</p>
                        <button
                          type="button"
                          className="mt-1 min-h-11 text-xs uppercase tracking-[0.1em] text-subtle hover:text-fg"
                          onClick={() => remove(s.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-border px-5 py-4">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.12em] text-muted">Total</span>
                <span className="font-display text-2xl text-accent">{formatUsd(total)}</span>
              </div>
              {items.length === 0 ? (
                <button
                  type="button"
                  disabled
                  className="flex min-h-11 w-full items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.14em] text-accent-fg disabled:opacity-40"
                >
                  Secure checkout
                </button>
              ) : (
                <Link
                  to="/checkout"
                  onClick={close}
                  className="flex min-h-11 w-full items-center justify-center rounded-sm bg-accent text-xs font-medium uppercase tracking-[0.14em] text-accent-fg"
                >
                  Secure checkout
                </Link>
              )}
            </div>
      </aside>
        </>
      ) : null}
    </>
  );
}
