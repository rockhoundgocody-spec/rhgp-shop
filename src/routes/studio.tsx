import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { formatUsd, specimens } from "@/data/specimens";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

type SceneMod = typeof import("@/components/studio/specimen-scene");

export const Route = createFileRoute("/studio")({
  validateSearch: (raw: Record<string, unknown>) => {
    const id = typeof raw.id === "string" ? raw.id : "tourmaline";
    return { id: specimens.some((s) => s.id === id) ? id : "tourmaline" };
  },
  component: StudioPage,
});

function StudioPage() {
  const { id } = Route.useSearch();
  const specimen = specimens.find((s) => s.id === id) ?? specimens[0]!;
  const add = useCart((s) => s.add);
  const has = useCart((s) => s.has);
  const inBag = has(specimen.id);
  const [Scene, setScene] = useState<SceneMod["SpecimenScene"] | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoRotate(false);
    let alive = true;
    void import("@/components/studio/specimen-scene").then((m) => {
      if (alive) setScene(() => m.SpecimenScene);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-bg text-fg">
      <div className="absolute inset-0 h-full w-full">
        {Scene ? (
          <Scene specimenId={specimen.id} autoRotate={autoRotate} />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">Preparing the piece</div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <Link to="/" className="pointer-events-auto text-fg no-underline">
            <span className="block font-display text-lg font-light tracking-wide">RockHound</span>
            <span className="block text-xs uppercase tracking-widest text-muted">Stop Shop</span>
          </Link>
          <button
            type="button"
            className="pointer-events-auto min-h-11 text-xs uppercase tracking-widest text-muted hover:text-fg"
            onClick={() => setAutoRotate((v) => !v)}
          >
            {autoRotate ? "Still" : "Turn"}
          </button>
        </div>

        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-widest text-muted">{specimen.locality}</p>
          <h1 className="mt-3 font-display text-4xl font-light italic leading-none md:text-6xl">
            {specimen.name}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{specimen.description}</p>
          <p className="mt-5 font-display text-2xl font-light">{formatUsd(specimen.price)}</p>
          <div className="mt-6 flex flex-wrap items-center gap-8">
            <button
              type="button"
              disabled={inBag}
              className="pointer-events-auto min-h-11 text-xs uppercase tracking-widest text-accent disabled:opacity-50"
              onClick={() => add(specimen.id)}
            >
              {inBag ? "Held" : "Reserve"}
            </button>
            <Link
              to="/"
              hash="collection"
              className="pointer-events-auto min-h-11 text-xs uppercase tracking-widest text-muted hover:text-fg"
            >
              Vault
            </Link>
          </div>

          <div className="pointer-events-auto mt-10 flex gap-3 overflow-x-auto pb-1">
            {specimens.map((s) => (
              <Link
                key={s.id}
                to="/studio"
                search={{ id: s.id }}
                aria-label={s.name}
                className={cn(
                  "size-12 shrink-0 overflow-hidden rounded-full border",
                  s.id === specimen.id ? "border-accent" : "border-border",
                )}
              >
                <img src={s.image} alt="" className="size-full object-cover" />
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs text-subtle">Drag to orbit · Scroll to draw nearer</p>
        </div>
      </div>
    </div>
  );
}
