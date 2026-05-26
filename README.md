# Salar Juice — Freshness In Every Sip

A modern, premium beverage company website for **Salar Juice**, a brand by **Mohsin Food & Beverages** (Islamabad, Pakistan).

Showcases the full product range — Mango, Peach, Lychee and Anaar fruit drinks plus Salar Bottled Water — with elegant scroll-based real-image animations, a pure white light theme, and a magazine-style product showcase.

## Live Tagline

> **Freshness In Every Sip**

## Tech Stack

- **Next.js 16** — App Router, Server Components, Image Optimization
- **Tailwind CSS v4** — Utility-first styling with custom theme variables
- **Framer Motion** — Scroll-based animations and transitions
- **Swiper.js** — Premium carousels and sliders
- **Lenis** — Buttery-smooth scrolling experience
- **TypeScript** — Type-safe development
- **Playfair Display + Inter** — Premium typography pairing

## Key Features

### Design

- Pure white light theme with soft pastel gradient accents (orange → green)
- Split-color brand headings (orange + green) reflecting the Salar identity
- Curved blob image shapes for an organic, premium look
- Glass-morphism floating cards
- Animated decorative blobs and dot patterns

### Animations

- Scroll-triggered parallax on real product images
- Hero entrance animations (fade, lift, scale)
- 3D-style scroll progress on product showcase rows
- Floating image animations
- Buttery-smooth Lenis scroll across the entire site

### Pages

- **Home** — Hero, brand intro, product showcase, featured carousel, process steps, why-choose-us, gallery, testimonials, CTA
- **About** — Story, mission & vision, team (Owner / GM / QC Manager), timeline, values, facility gallery
- **Products** — Premium scroll showcase, filterable catalogue, product modal, quality strip
- **Contact** — Contact cards, full form, map, business hours, WhatsApp CTA, FAQ accordion

### SEO

- Per-route metadata with title templates
- Open Graph + Twitter Card images
- JSON-LD structured data (Organization + Product ItemList)
- Dynamic `sitemap.xml` and `robots.txt`
- Optimized fonts with `display: swap`
- `next/image` with proper `sizes` attribute for fast LCP

### Responsiveness

- Fully responsive across mobile / tablet / desktop
- Touch-friendly carousels with custom navigation
- Mobile-optimized hamburger menu
- Fluid typography (`clamp()` based)

## Project Structure

```
my-appnpx/
├── app/
│   ├── about/          (page + layout for SEO)
│   ├── products/       (page + layout for SEO)
│   ├── contact/        (page + layout for SEO)
│   ├── layout.tsx      (root layout, metadata, JSON-LD)
│   ├── page.tsx        (home)
│   ├── globals.css     (theme variables + utilities)
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── HeroSection.tsx
│   ├── BrandIntro.tsx
│   ├── ProductShowcase.tsx
│   ├── FeaturedCarousel.tsx
│   ├── ProductCard.tsx
│   ├── ProcessSection.tsx
│   ├── WhyChooseUs.tsx
│   ├── ProductGallery.tsx
│   ├── Testimonials.tsx
│   ├── CTASection.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── SectionHeading.tsx
│   ├── SmoothScroll.tsx
│   ├── Icons.tsx
│   └── productsData.ts
└── public/
    └── (product images, team photos, logo)
```

## Getting Started

### Prerequisites

- Node.js 18.18 or higher
- npm / pnpm / yarn

### Install

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

## Brand & Contact

**Salar Juice** by **Mohsin Food & Beverages**

- Phone: 0333-4290029
- Email: mohsinfoodbeverage29@gmail.com
- Address: Bangial Road, CPEC M-14, Kanyal Interchange, Islamabad, Pakistan

## License

Proprietary — All Rights Reserved © Mohsin Food & Beverages.
