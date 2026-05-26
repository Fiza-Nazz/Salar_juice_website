import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Our Story, Mission & Vision",
  description:
    "Discover the story behind Salar Juice — a premium brand by Mohsin Food & Beverages dedicated to natural ingredients, hygienic production, and the purest refreshment from Islamabad, Pakistan.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Salar Juice — Mohsin Food & Beverages",
    description:
      "Our story, mission and vision. Premium fruit drinks crafted with natural ingredients under ISO 22000, HACCP and GMP certifications.",
    url: "/about",
    images: ["/about_image.png.jpg"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
