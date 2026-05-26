import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = "https://salarjuice.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Salar Juice — Freshness In Every Sip",
    template: "%s · Salar Juice",
  },
  description:
    "Salar Juice by Mohsin Food & Beverages — premium fruit drinks crafted with natural ingredients in Islamabad, Pakistan. Mango, Peach, Lychee, Anaar fruit drinks and Salar Bottled Water available in multiple sizes.",
  keywords: [
    "Salar Juice",
    "Mohsin Food and Beverages",
    "Pakistan juice brand",
    "premium fruit drinks",
    "mango drink",
    "peach drink",
    "lychee drink",
    "anaar pomegranate drink",
    "bottled water Pakistan",
    "Islamabad beverages",
    "natural fruit juice",
    "ISO 22000 certified juice",
    "Freshness in Every Sip",
  ],
  authors: [{ name: "Mohsin Food & Beverages" }],
  creator: "Mohsin Food & Beverages",
  publisher: "Mohsin Food & Beverages",
  applicationName: "Salar Juice",
  category: "Food & Beverages",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteUrl,
    siteName: "Salar Juice",
    title: "Salar Juice — Freshness In Every Sip",
    description:
      "Premium fruit drinks and bottled water by Mohsin Food & Beverages. Crafted with natural ingredients in Islamabad, Pakistan.",
    images: [
      {
        url: "/c791a313-4b39-4d2f-8666-2a312eb48631.jpg",
        width: 1200,
        height: 630,
        alt: "Salar Juice — Full Product Range",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salar Juice — Freshness In Every Sip",
    description:
      "Premium fruit drinks and bottled water by Mohsin Food & Beverages.",
    images: ["/c791a313-4b39-4d2f-8666-2a312eb48631.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.png.jpg",
    apple: "/logo.png.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // JSON-LD structured data for Local Business / Organization
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Salar Juice",
    legalName: "Mohsin Food & Beverages",
    url: siteUrl,
    logo: `${siteUrl}/logo.png.jpg`,
    slogan: "Freshness In Every Sip",
    description:
      "Premium beverage brand from Pakistan, producing natural fruit drinks and bottled water under ISO 22000:2018, HACCP and GMP certifications.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bangial Road, CPEC M-14, Kanyal Interchange",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+92-333-4290029",
      contactType: "customer service",
      email: "mohsinfoodbeverage29@gmail.com",
      areaServed: "PK",
      availableLanguage: ["en", "ur"],
    },
  };

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-neutral-900 antialiased font-sans">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
