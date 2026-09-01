import { useEffect, useRef, type MutableRefObject, type PointerEvent } from "react";
import { RippleEngine, type RippleParams } from "@/lib/ripple-engine";
import { cn } from "@/lib/utils";

export function RippleCanvas({
  params,
  engineRef,
  className,
  intro = true,
}: {
  params: RippleParams;
  engineRef?: MutableRefObject<RippleEngine | null>;
  className?: string;
  intro?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef(params);
  paramsRef.current = params;
  const localEngine = useRef<RippleEngine | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    let engine: RippleEngine;
    try {
      engine = new RippleEngine(canvas, { ...paramsRef.current });
    } catch {
      return;
    }
    localEngine.current = engine;
    if (engineRef) engineRef.current = engine;

    const fit = () => engine.resize(wrap.clientWidth || window.innerWidth, wrap.clientHeight || window.innerHeight);
    fit();
    if (intro && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      engine.pointer(wrap.clientWidth * 0.5, wrap.clientHeight * 0.42, false);
      engine.pointerEnd();
    }

    const ro = new ResizeObserver(fit);
    ro.observe(wrap);

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const p = paramsRef.current;
      engine.params.viscosity = p.viscosity;
      engine.params.strength = p.strength;
      engine.params.rain = p.rain;
      engine.params.mapId = p.mapId;
      engine.params.quiet = p.quiet;
      engine.step(dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      localEngine.current = null;
      if (engineRef) engineRef.current = null;
    };
  }, [engineRef, intro]);

  function onPointerDown(e: PointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    localEngine.current?.pointer(e.clientX, e.clientY, false);
  }

  function onPointerMove(e: PointerEvent<HTMLCanvasElement>) {
    const drag = e.currentTarget.hasPointerCapture(e.pointerId);
    localEngine.current?.pointer(e.clientX, e.clientY, drag);
  }

  function onPointerUp(e: PointerEvent<HTMLCanvasElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    localEngine.current?.pointerEnd();
  }

  return (
    <div ref={wrapRef} className={cn("absolute inset-0", className)}>
      <canvas
        ref={canvasRef}
        className="size-full touch-none"
        aria-label="Ripple surface"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={() => localEngine.current?.pointerEnd()}
      />
    </div>
  );
}
