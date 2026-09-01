import { useEffect, useRef, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Download, Pause, Play, Shuffle } from "lucide-react";
import { FlowFieldCanvas } from "@/components/flow-field-canvas";
import type { FlowEngine } from "@/lib/flow-engine";
import { FLOW_PALETTES } from "@/lib/flow-palettes";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/flow")({ component: FlowPage });

function FlowPage() {
  const engineRef = useRef<FlowEngine | null>(null);
  const [speed, setSpeed] = useState(90);
  const [trail, setTrail] = useState(62);
  const [paletteId, setPaletteId] = useState("vault");
  const [paused, setPaused] = useState(false);
  const [seed, setSeed] = useState(20260823);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  const params = { speed, trail, paletteId, paused, seed };

  function randomize() {
    const next = (Math.random() * 0xffffffff) >>> 0;
    setSeed(next);
    engineRef.current?.reseed(next);
  }

  async function exportPng() {
    const engine = engineRef.current;
    if (!engine) return;
    const blob = await engine.snapshot();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rockhound-field-${seed}.png`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="fixed inset-0 bg-bg text-fg">
      <FlowFieldCanvas params={params} engineRef={engineRef} />

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link to="/" className="pointer-events-auto font-display text-xl text-fg no-underline">
              RockHound <span className="text-accent">Stop Shop</span>
            </Link>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">Field</p>
          </div>
          <div className="pointer-events-auto flex flex-wrap justify-end gap-2">
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-sm border border-border bg-surface/90"
              aria-label={paused ? "Play" : "Pause"}
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            </button>
            <button
              type="button"
              className="flex min-h-11 items-center gap-2 rounded-sm border border-border bg-surface/90 px-3 text-xs uppercase tracking-[0.12em]"
              onClick={randomize}
            >
              <Shuffle className="size-3.5" />
              Seed
            </button>
            <button
              type="button"
              className="flex min-h-11 items-center gap-2 rounded-sm border border-border bg-surface/90 px-3 text-xs uppercase tracking-[0.12em]"
              onClick={() => void exportPng()}
            >
              <Download className="size-3.5" />
              PNG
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
            <label className="block text-xs text-muted">
              Speed
              <input
                type="range"
                min={20}
                max={220}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="h-11 w-full"
                suppressHydrationWarning
              />
            </label>
            <label className="block text-xs text-muted">
              Trail
              <input
                type="range"
                min={8}
                max={100}
                value={trail}
                onChange={(e) => setTrail(Number(e.target.value))}
                className="h-11 w-full"
                suppressHydrationWarning
              />
            </label>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.12em] text-muted">Palette</p>
              <div className="flex flex-wrap gap-2">
                {FLOW_PALETTES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={cn(
                      "flex min-h-11 items-center gap-2 rounded-sm border px-3 text-xs",
                      paletteId === p.id ? "border-accent text-fg" : "border-border text-muted",
                    )}
                    onClick={() => setPaletteId(p.id)}
                  >
                    <span
                      className="size-2.5 rounded-full"
                      style={{
                        background: `rgb(${p.colors[0]!.join(",")})`,
                      }}
                    />
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-subtle">Seed {seed}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
