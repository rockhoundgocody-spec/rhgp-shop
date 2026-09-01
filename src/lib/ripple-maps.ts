export type RippleMap = {
  id: string;
  label: string;
  stops: [number, number, number][];
};

export const RIPPLE_MAPS: RippleMap[] = [
  {
    id: "vault",
    label: "Vault",
    stops: [
      [10, 10, 11],
      [42, 40, 36],
      [122, 143, 124],
      [184, 168, 136],
      [242, 239, 232],
    ],
  },
  {
    id: "pool",
    label: "Pool",
    stops: [
      [6, 18, 28],
      [18, 64, 88],
      [48, 140, 158],
      [164, 214, 216],
      [232, 244, 242],
    ],
  },
  {
    id: "fluorite",
    label: "Fluorite",
    stops: [
      [8, 12, 28],
      [28, 52, 110],
      [61, 111, 214],
      [154, 188, 232],
      [230, 236, 246],
    ],
  },
  {
    id: "ink",
    label: "Ink",
    stops: [
      [10, 10, 11],
      [28, 28, 30],
      [90, 88, 82],
      [180, 176, 168],
      [242, 239, 232],
    ],
  },
  {
    id: "tourmaline",
    label: "Tourmaline",
    stops: [
      [12, 22, 16],
      [30, 90, 62],
      [47, 138, 90],
      [212, 106, 138],
      [242, 214, 218],
    ],
  },
];

export function mapById(id: string) {
  return RIPPLE_MAPS.find((m) => m.id === id) ?? RIPPLE_MAPS[0]!;
}

export function buildLut(stops: [number, number, number][]) {
  const lut = new Uint8ClampedArray(256 * 3);
  const n = stops.length - 1;
  for (let i = 0; i < 256; i++) {
    const t = i / 255;
    const x = t * n;
    const k = Math.min(n - 1, Math.floor(x));
    const f = x - k;
    const a = stops[k]!;
    const b = stops[k + 1]!;
    const o = i * 3;
    lut[o] = a[0] + (b[0] - a[0]) * f;
    lut[o + 1] = a[1] + (b[1] - a[1]) * f;
    lut[o + 2] = a[2] + (b[2] - a[2]) * f;
  }
  return lut;
}
