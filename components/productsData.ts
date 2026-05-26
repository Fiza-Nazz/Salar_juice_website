export interface Product {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  sizes: string[];
  color: string;
  accentColor: string;
  image: string;
  bottleImage: string;
}

export const products: Product[] = [
  {
    id: "mango",
    name: "Mango Fruit Drink",
    shortName: "Mango",
    tagline:
      "Golden Harvest — the rich, authentic sweetness of hand-picked tropical mangoes.",
    description:
      "Crafted with the finest, hand-picked fruit for a truly premium taste. Made with natural ingredients and no artificial flavours.",
    sizes: ["250ml", "500ml", "1000ml", "2L", "5L"],
    color: "#F97316",
    accentColor: "#FBBF24",
    image: "/669dd323-f8ac-4afd-880b-9105109204f1.jpg",
    bottleImage: "/a726f860-ab57-43ce-85cb-e44902cc3c4f.jpg",
  },
  {
    id: "peach",
    name: "Peach Fruit Drink",
    shortName: "Peach",
    tagline:
      "Velvety Bliss — smooth, subtle, and satisfying. The pure delicate taste of orchard-fresh peaches.",
    description:
      "A wonderfully hydrating and gentle flavour profile, perfect for any time of day. Pure simplicity, delicious refreshment, guaranteed.",
    sizes: ["250ml", "500ml", "1000ml"],
    color: "#FB923C",
    accentColor: "#F472B6",
    image: "/a43e3208-9a54-48d3-8b1b-945f68fabf58.jpg",
    bottleImage: "/a43e3208-9a54-48d3-8b1b-945f68fabf58.jpg",
  },
  {
    id: "lychee",
    name: "Lychee Fruit Drink",
    shortName: "Lychee",
    tagline:
      "Exotic Burst — light, floral and uniquely refreshing. A delicate adventure for your senses.",
    description:
      "Sourced from the best lychee gardens to ensure superior quality. The perfect, crisp companion to refresh your day with subtle sweetness.",
    sizes: ["250ml", "500ml", "1000ml"],
    color: "#22C55E",
    accentColor: "#86EFAC",
    image: "/a1005e4f-3b54-442d-b1e5-e2392666953c.jpg",
    bottleImage: "/f4090b2e-7a82-4ae1-a56c-98cf2477b8a3.jpg",
  },
  {
    id: "anaar",
    name: "Anaar Fruit Drink",
    shortName: "Pomegranate",
    tagline:
      "Vibrant Energy — bold, tart and packed with the natural goodness of pomegranate.",
    description:
      "Start your day with the revitalising taste of pure, natural pomegranate. A bold, delicious way to boost your daily fruit intake.",
    sizes: ["250ml", "500ml", "1000ml", "2L"],
    color: "#DC2626",
    accentColor: "#F87171",
    image: "/933119f2-5483-4e55-ae59-cbf9218e8947.jpg",
    bottleImage: "/933119f2-5483-4e55-ae59-cbf9218e8947.jpg",
  },
  {
    id: "water",
    name: "Salar Bottled Water",
    shortName: "Water",
    tagline:
      "Pure & Safe — crystal clear drinking water. Purity guaranteed, hygienically packed.",
    description:
      "Sourced from trusted natural reserves and processed through our state-of-the-art RO system under strict international standards.",
    sizes: ["500ml", "1500ml"],
    color: "#3B82F6",
    accentColor: "#93C5FD",
    image: "/7c2bd49a-fdfd-4c32-b123-188e959205ea.jpg",
    bottleImage: "/7c2bd49a-fdfd-4c32-b123-188e959205ea.jpg",
  },
];
