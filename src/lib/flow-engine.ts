import { paletteById, type Palette } from "@/lib/flow-palettes";
import { Perlin3 } from "@/lib/perlin";

export type FlowParams = {
  speed: number;
  trail: number;
  paletteId: string;
  paused: boolean;
  seed: number;
};

const TAU = Math.PI * 2;
const BG = [10, 10, 11] as const;

export class FlowEngine {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  params: FlowParams;
  private noise: Perlin3;
  private x: Float32Array = new Float32Array(0);
  private y: Float32Array = new Float32Array(0);
  private shade: Float32Array = new Float32Array(0);
  private n = 0;
  private z = 0;
  private w = 0;
  private h = 0;
  private scale = 0.0022;
  private palette: Palette;
  private buckets: number[][] = [];

  constructor(canvas: HTMLCanvasElement, params: FlowParams) {
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("Canvas 2D unavailable");
    this.canvas = canvas;
    this.ctx = ctx;
    this.params = params;
    this.noise = new Perlin3(params.seed);
    this.palette = paletteById(params.paletteId);
  }

  resize(cssW: number, cssH: number) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(cssW * dpr));
    this.canvas.height = Math.max(1, Math.floor(cssH * dpr));
    this.canvas.style.width = `${cssW}px`;
    this.canvas.style.height = `${cssH}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.w = cssW;
    this.h = cssH;
    const density = window.matchMedia("(max-width: 640px)").matches ? 140 : 70;
    const next = Math.max(800, Math.min(9000, Math.floor((cssW * cssH) / density)));
    if (next !== this.n) this.spawn(next);
    this.clear();
  }

  reseed(seed: number) {
    this.params.seed = seed;
    this.noise = new Perlin3(seed);
    this.z = 0;
    this.spawn(this.n);
    this.clear();
  }

  setPalette(id: string) {
    this.params.paletteId = id;
    this.palette = paletteById(id);
  }

  step(dt: number) {
    if (this.params.paused || this.n === 0) return;
    const speed = this.params.speed;
    const fade = 0.012 + (1 - this.params.trail / 100) * 0.14;
    this.ctx.fillStyle = `rgba(${BG[0]},${BG[1]},${BG[2]},${fade})`;
    this.ctx.fillRect(0, 0, this.w, this.h);

    const { x, y, shade, noise, scale, z, w, h } = this;
    const colors = this.palette.colors;
    while (this.buckets.length < colors.length) this.buckets.push([]);
    for (let c = 0; c < colors.length; c++) this.buckets[c]!.length = 0;

    this.z = z + dt * 0.07;

    for (let i = 0; i < this.n; i++) {
      const px = x[i]!;
      const py = y[i]!;
      const n1 = noise.noise(px * scale, py * scale, this.z);
      const n2 = noise.noise(px * scale + 19.1, py * scale + 7.3, this.z + 2.1);
      const angle = n1 * TAU;
      const mag = (0.55 + n2 * 0.45) * speed;
      let nx = px + Math.cos(angle) * mag * dt;
      let ny = py + Math.sin(angle) * mag * dt;
      if (nx < 0) nx += w;
      else if (nx >= w) nx -= w;
      if (ny < 0) ny += h;
      else if (ny >= h) ny -= h;
      x[i] = nx;
      y[i] = ny;
      shade[i] = (n1 + 1) * 0.5;
    }

    for (let i = 0; i < this.n; i++) {
      const idx = Math.min(colors.length - 1, Math.floor(shade[i]! * colors.length));
      this.buckets[idx]!.push(i);
    }
    for (let c = 0; c < colors.length; c++) {
      const list = this.buckets[c]!;
      if (list.length === 0) continue;
      const [r, g, b] = colors[c]!;
      this.ctx.fillStyle = `rgb(${r},${g},${b})`;
      for (const i of list) {
        this.ctx.fillRect(x[i]!, y[i]!, 1.35, 1.35);
      }
    }
  }

  snapshot(): Promise<Blob> {
    return new Promise((resolve, reject) => {
      this.canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Export failed"));
      }, "image/png");
    });
  }

  private spawn(count: number) {
    this.n = count;
    this.x = new Float32Array(count);
    this.y = new Float32Array(count);
    this.shade = new Float32Array(count);
    let s = this.params.seed >>> 0;
    for (let i = 0; i < count; i++) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      this.x[i] = (s / 4294967296) * this.w;
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      this.y[i] = (s / 4294967296) * this.h;
    }
  }

  private clear() {
    this.ctx.fillStyle = `rgb(${BG[0]},${BG[1]},${BG[2]})`;
    this.ctx.fillRect(0, 0, this.w, this.h);
  }
}
