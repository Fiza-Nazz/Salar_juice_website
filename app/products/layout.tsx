import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products — Mango, Peach, Lychee, Anaar & Water",
  description:
    "Explore the full Salar Juice range — Mango, Peach, Lychee and Anaar fruit drinks plus Salar Bottled Water. Available in 250ml, 500ml, 1L, 2L and 5L sizes. Premium quality from Islamabad, Pakistan.",
  keywords: [
    "Salar Juice products",
    "mango fruit drink Pakistan",
    "peach drink",
    "lychee fruit drink",
    "anaar pomegranate juice",
    "Salar bottled water",
    "250ml fruit juice",
    "500ml fruit juice",
    "1 litre fruit drink",
    "2 litre family juice",
    "5L mango drink",
  ],
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Our Products — Salar Juice Range",
    description:
      "Five signature fruit drinks and Salar Bottled Water — crafted with natural ingredients in Islamabad.",
    url: "/products",
    images: [
      {
        url: "/c791a313-4b39-4d2f-8666-2a312eb48631.jpg",
        width: 1200,
        height: 630,
        alt: "Salar Juice Product Range",
      },
    ],
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // JSON-LD ProductCollection
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Salar Juice Product Range",
    itemListElement: [
      {
        "@type": "Product",
        position: 1,
        name: "Mango Fruit Drink",
        brand: { "@type": "Brand", name: "Salar Juice" },
        description: "Premium mango fruit drink crafted with natural ingredients.",
        category: "Fruit Drink",
      },
      {
        "@type": "Product",
        position: 2,
        name: "Peach Fruit Drink",
        brand: { "@type": "Brand", name: "Salar Juice" },
        description: "Smooth, gentle peach drink from orchard-fresh peaches.",
        category: "Fruit Drink",
      },
      {
        "@type": "Product",
        position: 3,
        name: "Lychee Fruit Drink",
        brand: { "@type": "Brand", name: "Salar Juice" },
        description: "Floral, refreshing lychee drink with subtle sweetness.",
        category: "Fruit Drink",
      },
      {
        "@type": "Product",
        position: 4,
        name: "Anaar Fruit Drink",
        brand: { "@type": "Brand", name: "Salar Juice" },
        description: "Bold pomegranate drink packed with natural goodness.",
        category: "Fruit Drink",
      },
      {
        "@type": "Product",
        position: 5,
        name: "Salar Bottled Water",
        brand: { "@type": "Brand", name: "Salar Juice" },
        description: "Pure, hygienically packed bottled drinking water.",
        category: "Bottled Water",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      {children}
    </>
  );
}
