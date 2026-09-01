export type Palette = {
  id: string;
  label: string;
  colors: [number, number, number][];
};

export const FLOW_PALETTES: Palette[] = [
  {
    id: "vault",
    label: "Vault",
    colors: [
      [184, 168, 136],
      [242, 239, 232],
      [122, 143, 124],
      [158, 148, 128],
    ],
  },
  {
    id: "paprok",
    label: "Tourmaline",
    colors: [
      [212, 106, 138],
      [47, 138, 90],
      [232, 176, 188],
      [30, 90, 62],
    ],
  },
  {
    id: "blanchard",
    label: "Fluorite",
    colors: [
      [61, 111, 214],
      [154, 188, 232],
      [28, 52, 110],
      [210, 222, 240],
    ],
  },
  {
    id: "merelani",
    label: "Tanzanite",
    colors: [
      [75, 60, 184],
      [106, 88, 212],
      [186, 176, 232],
      [32, 24, 88],
    ],
  },
  {
    id: "muzo",
    label: "Emerald",
    colors: [
      [31, 138, 77],
      [186, 220, 176],
      [14, 72, 44],
      [232, 228, 218],
    ],
  },
  {
    id: "sweet-home",
    label: "Rhodochrosite",
    colors: [
      [196, 59, 74],
      [232, 150, 148],
      [120, 32, 44],
      [242, 214, 210],
    ],
  },
];

export function paletteById(id: string) {
  return FLOW_PALETTES.find((p) => p.id === id) ?? FLOW_PALETTES[0]!;
}
