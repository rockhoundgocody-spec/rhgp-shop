import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { AssistantPanel } from "@/components/assistant-panel";
import { CartDrawer } from "@/components/cart-drawer";
import { RippleCanvas } from "@/components/ripple-canvas";
import { formatUsd, specimens } from "@/data/specimens";
import { useCart } from "@/lib/cart-store";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [seed, setSeed] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const add = useCart((s) => s.add);
  const has = useCart((s) => s.has);
  const ids = useCart((s) => s.ids);
  const featured = specimens[0]!;
  const rest = specimens.slice(1);

  function inquire(name: string) {
    setSeed(name);
    setAssistantOpen(true);
  }

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="fixed top-0 z-30 w-full">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6">
          <a href="#top" className="text-fg no-underline">
            <span className="block font-display text-lg font-light tracking-wide">RockHound</span>
            <span className="block text-xs uppercase tracking-widest text-muted">Stop Shop</span>
          </a>
          <nav className="hidden items-center gap-10 text-xs uppercase tracking-widest text-muted md:flex">
            <a href="#collection" className="hover:text-fg">
              Collection
            </a>
            <Link to="/studio" search={{ id: "tourmaline" }} className="hover:text-fg">
              Studio
            </Link>
            <button type="button" className="hover:text-fg" onClick={() => inquire("the vault")}>
              Inquiry
            </button>
          </nav>
          <div className="flex items-center gap-1">
            <CartDrawer />
            <button
              type="button"
              className="flex size-11 items-center justify-center md:hidden"
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="flex flex-col gap-1.5">
                <span className="block h-px w-5 bg-fg" />
                <span className="block h-px w-5 bg-fg" />
              </span>
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav className="border-t border-border bg-bg/90 px-6 py-3 md:hidden">
            {[
              ["#collection", "Collection"],
              ["/studio", "Studio"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="flex min-h-11 items-center text-sm text-muted"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <button
              type="button"
              className="flex min-h-11 items-center text-sm text-muted"
              onClick={() => {
                setMenuOpen(false);
                inquire("the vault");
              }}
            >
              Inquiry
            </button>
          </nav>
        ) : null}
      </header>

      <main id="top">
        <section className="relative min-h-screen overflow-hidden">
          <RippleCanvas
            params={{ viscosity: 42, strength: 90, mapId: "ink", rain: false, quiet: true }}
          />
          <div className="pointer-events-none absolute inset-0 bg-bg/40" />
          <div className="pointer-events-none relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pb-20 pt-28 text-center">
            <p className="mb-8 text-xs uppercase tracking-widest text-muted">
              Private vault · By appointment
            </p>
            <h1 className="max-w-4xl font-display text-5xl font-light italic leading-none text-fg md:text-8xl">
              Only the rare.
            </h1>
            <p className="mt-8 max-w-md font-display text-xl font-light leading-relaxed text-muted">
              Singular mineral specimens of museum caliber. Never bulk. Never ordinary.
            </p>
            <a
              href="#collection"
              className="pointer-events-auto mt-12 text-xs uppercase tracking-widest text-accent hover:text-fg"
            >
              The collection
            </a>
          </div>
        </section>

        <section id="collection" className="bg-bg px-6 pb-28 pt-24">
          <div className="mx-auto mb-20 max-w-xl text-center">
            <p className="text-xs uppercase tracking-widest text-muted">Current offering</p>
            <h2 className="mt-4 font-display text-4xl font-light italic md:text-5xl">Six pieces. One of each.</h2>
          </div>

          <article className="mx-auto mb-28 flex max-w-4xl flex-col items-center gap-12 md:flex-row md:items-center md:justify-center">
            <Link
              to="/studio"
              search={{ id: featured.id }}
              className="block size-64 shrink-0 overflow-hidden rounded-full border border-border md:size-80"
            >
              <img
                src={featured.image}
                alt={featured.name}
                className="size-full object-cover"
              />
            </Link>
            <div className="max-w-sm text-center md:text-left">
              <p className="text-xs uppercase tracking-widest text-muted">{featured.locality}</p>
              <h3 className="mt-3 font-display text-4xl font-light">{featured.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{featured.description}</p>
              <p className="mt-6 font-display text-2xl font-light">{formatUsd(featured.price)}</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 md:justify-start">
                <button
                  type="button"
                  disabled={has(featured.id)}
                  className="min-h-11 text-xs uppercase tracking-widest text-accent disabled:opacity-50"
                  onClick={() => add(featured.id)}
                >
                  {has(featured.id) ? "Held" : "Reserve"}
                </button>
                <Link
                  to="/studio"
                  search={{ id: featured.id }}
                  className="min-h-11 text-xs uppercase tracking-widest text-muted hover:text-fg"
                >
                  Studio
                </Link>
              </div>
            </div>
          </article>

          <div className="mx-auto flex max-w-5xl flex-wrap items-start justify-center gap-x-12 gap-y-16">
            {rest.map((s) => {
              const inBag = has(s.id);
              return (
                <article key={s.id} className="w-44 text-center sm:w-52">
                  <Link
                    to="/studio"
                    search={{ id: s.id }}
                    className="mx-auto block size-44 overflow-hidden rounded-full border border-border sm:size-52"
                  >
                    <img src={s.image} alt={s.name} className="size-full object-cover" />
                  </Link>
                  <h3 className="mt-5 font-display text-xl font-light">{s.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-widest text-muted">{s.locality}</p>
                  <p className="mt-2 font-display text-lg font-light">{formatUsd(s.price)}</p>
                  <div className="mt-3 flex justify-center gap-4">
                    <button
                      type="button"
                      disabled={inBag}
                      className="min-h-11 text-xs uppercase tracking-widest text-accent disabled:opacity-50"
                      onClick={() => add(s.id)}
                    >
                      {inBag ? "Held" : "Reserve"}
                    </button>
                    <Link
                      to="/studio"
                      search={{ id: s.id }}
                      className="flex min-h-11 items-center text-xs uppercase tracking-widest text-muted hover:text-fg"
                    >
                      Studio
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="philosophy" className="mx-auto max-w-3xl px-6 py-28 text-center">
          <p className="font-display text-3xl font-light italic leading-snug text-fg md:text-4xl">
            Where the field ends, the exceptional begins.
          </p>
          <p className="mx-auto mt-10 max-w-lg text-sm leading-relaxed text-muted">
            RockHound-Go is the hunt. Stop Shop is the vault. We hold only high-dollar,
            one-of-a-kind specimens — documented, insured, and offered privately. No lots.
            No wholesale. Help at will.
          </p>
        </section>

        <section className="px-6 pb-28 text-center">
          <p className="text-xs uppercase tracking-widest text-muted">
            {ids.length > 0 ? "A hold is open" : "Private inquiry"}
          </p>
          <h2 className="mt-4 font-display text-4xl font-light italic">By appointment</h2>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted">
            Reserve a unique piece. A specialist sends provenance papers and a private
            invoice. Forty-eight hours. Discreet shipping worldwide.
          </p>
          <button
            type="button"
            className="mt-10 min-h-11 text-xs uppercase tracking-widest text-accent hover:text-fg"
            onClick={() => inquire("the vault")}
          >
            Speak with the house
          </button>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-12 text-center">
        <p className="font-display text-2xl font-light">RockHound Stop Shop</p>
        <p className="mt-3 text-xs uppercase tracking-widest text-muted">
          Luxury specimens · Not by bulk
        </p>
        <nav className="mt-8 flex flex-wrap justify-center gap-8 text-xs uppercase tracking-widest text-subtle">
          <Link to="/studio" search={{ id: "tourmaline" }} className="hover:text-fg">
            Studio
          </Link>
          <Link to="/flow" className="hover:text-fg">
            Field
          </Link>
          <Link to="/ripple" className="hover:text-fg">
            Ripple
          </Link>
        </nav>
        <p className="mt-8 text-xs text-subtle">Sister to RockHound-Go</p>
      </footer>

      <AssistantPanel open={assistantOpen} onOpenChange={setAssistantOpen} seed={seed} />
    </div>
  );
}
