import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Get in Touch with Salar Juice",
  description:
    "Get in touch with Mohsin Food & Beverages for bulk orders, distributorship, or product inquiries. Call 0333-4290029, email mohsinfoodbeverage29@gmail.com, or visit our Islamabad facility.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Salar Juice",
    description:
      "Phone, email, address and contact form — get in touch with Mohsin Food & Beverages, Islamabad.",
    url: "/contact",
    images: ["/1899f1e0-b4c4-45b9-a9a0-572ae5c0541d.jpg"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
