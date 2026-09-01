import { useEffect, useRef, type MutableRefObject } from "react";
import { FlowEngine, type FlowParams } from "@/lib/flow-engine";

export function FlowFieldCanvas({
  params,
  engineRef,
}: {
  params: FlowParams;
  engineRef: MutableRefObject<FlowEngine | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef(params);
  paramsRef.current = params;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new FlowEngine(canvas, { ...paramsRef.current });
    engineRef.current = engine;

    const fit = () => {
      engine.resize(window.innerWidth, window.innerHeight);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(document.documentElement);

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const p = paramsRef.current;
      engine.params.speed = p.speed;
      engine.params.trail = p.trail;
      engine.params.paused = p.paused;
      if (engine.params.paletteId !== p.paletteId) engine.setPalette(p.paletteId);
      engine.step(dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      engineRef.current = null;
    };
  }, [engineRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 size-full touch-none"
      aria-label="Flow field"
    />
  );
}
