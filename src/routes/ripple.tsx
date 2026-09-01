import { useEffect, useRef, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { CloudRain, Eraser } from "lucide-react";
import { RippleCanvas } from "@/components/ripple-canvas";
import type { RippleEngine } from "@/lib/ripple-engine";
import { RIPPLE_MAPS } from "@/lib/ripple-maps";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ripple")({ component: RipplePage });

function RipplePage() {
  const engineRef = useRef<RippleEngine | null>(null);
  const [viscosity, setViscosity] = useState(22);
  const [strength, setStrength] = useState(280);
  const [mapId, setMapId] = useState("vault");
  const [rain, setRain] = useState(false);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setRain(false);
  }, []);

  const params = { viscosity, strength, mapId, rain };

  return (
    <div className="fixed inset-0 bg-bg text-fg">
      <RippleCanvas params={params} engineRef={engineRef} />

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link to="/" className="pointer-events-auto font-display text-xl text-fg no-underline">
              RockHound <span className="text-accent">Stop Shop</span>
            </Link>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">Ripple</p>
          </div>
          <div className="pointer-events-auto flex flex-wrap justify-end gap-2">
            <button
              type="button"
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-sm border px-3 text-xs uppercase tracking-[0.12em]",
                rain ? "border-accent bg-surface/90 text-fg" : "border-border bg-surface/90 text-muted",
              )}
              onClick={() => setRain((v) => !v)}
            >
              <CloudRain className="size-3.5" />
              Rain
            </button>
            <button
              type="button"
              className="flex min-h-11 items-center gap-2 rounded-sm border border-border bg-surface/90 px-3 text-xs uppercase tracking-[0.12em]"
              onClick={() => engineRef.current?.clear()}
            >
              <Eraser className="size-3.5" />
              Clear
            </button>
          </div>
        </div>

        <div className="pointer-events-auto max-w-xl rounded-lg border border-border bg-surface/90 p-4">
          <button
            type="button"
            className="mb-3 flex min-h-11 w-full items-center justify-between text-xs uppercase tracking-[0.12em] text-muted md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            Controls
            <span>{open ? "Hide" : "Show"}</span>
          </button>
          <div className={cn("space-y-4", open ? "block" : "hidden md:block")}>
            <p className="text-sm text-muted">Move across the surface. Drag for heavier waves.</p>
            <label className="block text-xs text-muted">
              Viscosity
              <input
                type="range"
                min={4}
                max={92}
                value={viscosity}
                onChange={(e) => setViscosity(Number(e.target.value))}
                className="h-11 w-full"
                suppressHydrationWarning
              />
            </label>
            <label className="block text-xs text-muted">
              Wave strength
              <input
                type="range"
                min={40}
                max={420}
                value={strength}
                onChange={(e) => setStrength(Number(e.target.value))}
                className="h-11 w-full"
                suppressHydrationWarning
              />
            </label>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.12em] text-muted">Color map</p>
              <div className="flex flex-wrap gap-2">
                {RIPPLE_MAPS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={cn(
                      "flex min-h-11 items-center gap-2 rounded-sm border px-3 text-xs",
                      mapId === m.id ? "border-accent text-fg" : "border-border text-muted",
                    )}
                    onClick={() => setMapId(m.id)}
                  >
                    <span
                      className="size-2.5 rounded-full"
                      style={{ background: `rgb(${m.stops[3]!.join(",")})` }}
                    />
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
