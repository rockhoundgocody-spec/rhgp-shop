export type Specimen = {
  id: string;
  name: string;
  locality: string;
  description: string;
  price: number;
  badge?: string;
  image: string;
};

export function formatUsd(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export const specimens: Specimen[] = [
  {
    id: "tourmaline",
    name: "Watermelon Tourmaline",
    locality: "Paprok, Afghanistan",
    description:
      "Exceptional bi-color crystal with vivid pink core and emerald-green rim. Flawless termination and glass-like luster. Cabinet size.",
    price: 48500,
    badge: "Featured",
    image: "/specimens/tourmaline.jpg",
  },
  {
    id: "fluorite",
    name: "Bingham Blue Fluorite",
    locality: "Blanchard Mine, New Mexico",
    description:
      "Museum-quality cubic fluorite with intense blue phantoms. 1.93 kg. Exceptional transparency and zoning.",
    price: 32000,
    image: "/specimens/fluorite.jpg",
  },
  {
    id: "gold",
    name: "Crystallized Native Gold",
    locality: "Eagle's Nest Mine, California",
    description:
      "Elegant leaf-gold crystallization on quartz matrix. 87 grams pure gold content. Classic California locality.",
    price: 125000,
    badge: "Rare",
    image: "/specimens/gold.jpg",
  },
  {
    id: "tanzanite",
    name: "Tanzanite Crystal",
    locality: "Merelani Hills, Tanzania",
    description:
      "Large gem-grade tanzanite with intense blue-violet dichroism. Exceptional clarity and size for the species.",
    price: 67800,
    image: "/specimens/tanzanite.jpg",
  },
  {
    id: "emerald",
    name: "Emerald on Calcite",
    locality: "Muzo Mine, Colombia",
    description:
      "Fine emerald crystals on white calcite matrix. Classic Muzo green with excellent transparency. Historic piece.",
    price: 89000,
    image: "/specimens/emerald.jpg",
  },
  {
    id: "rhodochrosite",
    name: "Rhodochrosite Stalactite",
    locality: "Sweet Home Mine, Colorado",
    description:
      "Deep cherry-red rhodochrosite stalactite. One of the finest remaining from the legendary Sweet Home locality.",
    price: 210000,
    badge: "Iconic",
    image: "/specimens/rhodochrosite.jpg",
  },
];

export function specimenById(id: string) {
  return specimens.find((s) => s.id === id);
}
