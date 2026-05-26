"use client";

import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { products, Product } from "@/components/productsData";
import { ArrowUpRightIcon, CloseIcon, SparkleIcon } from "@/components/Icons";

const filters = ["All", "Fruit Drinks", "Water"];

/* ─────────────────────────────────────────── */
/*  Scroll-driven product feature row         */
/*  Small image + parallax + smooth motion    */
/* ─────────────────────────────────────────── */
function FeatureRow({
  product,
  index,
  onOpen,
}: {
  product: Product;
  index: number;
  onOpen: (p: Product) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["50px", "-50px"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.97]);
  const imgRotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);
  const textY = useTransform(scrollYProgress, [0, 1], ["20px", "-20px"]);
  const blobX = useTransform(scrollYProgress, [0, 1], ["-30px", "30px"]);

  const reverse = index % 2 === 1;
  const palette = [
    { bg: "bg-orange-50", blob: "bg-orange-200/60" },
    { bg: "bg-rose-50", blob: "bg-rose-200/60" },
    { bg: "bg-emerald-50", blob: "bg-emerald-200/60" },
    { bg: "bg-red-50", blob: "bg-red-200/60" },
    { bg: "bg-blue-50", blob: "bg-blue-200/60" },
  ];
  const p = palette[index % palette.length];

  return (
    <div
      ref={ref}
      className={`relative py-16 md:py-24 ${p.bg} overflow-hidden`}
    >
      <motion.div
        style={{ x: blobX }}
        className={`absolute top-1/2 ${reverse ? "right-0" : "left-0"} w-[300px] h-[300px] ${p.blob} blob-1 blur-3xl -translate-y-1/2`}
      />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-10">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* IMAGE — smaller, smoother */}
          <motion.div
            style={{ y: imgY, scale: imgScale, rotate: imgRotate }}
            className="lg:col-span-5 relative mx-auto w-full max-w-[360px] aspect-[4/5]"
          >
            <div className="absolute inset-0 blob-2 overflow-hidden shadow-2xl premium-shadow">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 90vw, 360px"
                className="object-cover"
              />
            </div>

            {/* Number tag */}
            <div
              className="absolute -top-3 -left-3 w-14 h-14 rounded-full flex items-center justify-center font-display text-xl font-bold text-white shadow-xl"
              style={{ background: product.color }}
            >
              0{index + 1}
            </div>

            {/* Floating size badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-3 -right-3 glass-card px-4 py-2 rounded-full"
            >
              <span className="text-[10px] font-bold tracking-wider uppercase text-neutral-700">
                {product.sizes.length} sizes
              </span>
            </motion.div>
          </motion.div>

          {/* TEXT */}
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-px"
                style={{ background: product.color }}
              />
              <span
                className="eyebrow"
                style={{ color: product.color }}
              >
                {product.shortName}
              </span>
            </div>

            <h3 className="heading-md text-3xl md:text-4xl lg:text-5xl text-neutral-900 mb-5">
              {product.name}
            </h3>

            <p className="body-elegant text-sm md:text-base text-neutral-600 mb-7 max-w-lg">
              {product.description}
            </p>

            {/* Sizes */}
            <div className="mb-8">
              <div className="text-[10px] tracking-[0.2em] uppercase font-bold text-neutral-500 mb-3">
                Available Sizes
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <span
                    key={size}
                    className="text-[11px] px-3.5 py-1.5 rounded-full font-bold border"
                    style={{
                      borderColor: product.color,
                      color: product.color,
                      background: `${product.color}10`,
                    }}
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => onOpen(product)}
              className="inline-flex items-center gap-3 group"
            >
              <span className="text-sm font-bold tracking-wider uppercase text-neutral-900 group-hover:opacity-70 transition-opacity duration-500">
                View Details
              </span>
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-45"
                style={{ background: product.color }}
              >
                <ArrowUpRightIcon size={14} />
              </div>
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/*  Compact product card for grid             */
/* ─────────────────────────────────────────── */
function CompactCard({
  product,
  index,
  onClick,
}: {
  product: Product;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-md shadow-neutral-200/40 hover:shadow-xl hover:shadow-orange-200/40 transition-all duration-500 cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: product.color }}
        />
        <div
          className="absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center text-white font-display font-bold text-xs shadow-md"
          style={{ background: product.color }}
        >
          0{index + 1}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg text-neutral-900 mb-1 group-hover:text-orange-600 transition-colors duration-500">
          {product.name}
        </h3>
        <p className="text-xs text-neutral-500 line-clamp-2 mb-4">
          {product.tagline}
        </p>
        <div className="flex flex-wrap gap-1">
          {product.sizes.slice(0, 4).map((size) => (
            <span
              key={size}
              className="text-[9px] tracking-wider uppercase font-bold px-2 py-0.5 rounded-full"
              style={{
                background: `${product.color}15`,
                color: product.color,
              }}
            >
              {size}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────── */
/*  Page                                       */
/* ─────────────────────────────────────────── */
export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState<Product | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBlobY = useTransform(heroProgress, [0, 1], ["0%", "40%"]);
  const heroTextY = useTransform(heroProgress, [0, 1], ["0%", "-30%"]);

  const filtered = products.filter((p) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Water") return p.id === "water";
    return p.id !== "water";
  });

  return (
    <div className="bg-white">

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative pt-36 md:pt-44 pb-20 overflow-hidden bg-hero-pastel"
      >
        <motion.div
          style={{ y: heroBlobY }}
          className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-orange-200/40 blob-1 blur-3xl animate-blob"
        />
        <motion.div
          style={{ y: heroBlobY }}
          className="absolute -bottom-32 -right-32 w-[400px] h-[400px] bg-emerald-200/40 blob-2 blur-3xl animate-blob"
        />

        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-10">
          <motion.div
            style={{ y: heroTextY }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white shadow-lg shadow-orange-100/50 border border-orange-100 mb-6"
            >
              <SparkleIcon size={12} className="text-orange-500" />
              <span className="eyebrow text-orange-600 text-[10px]">
                Premium Beverage Range
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="heading-xl text-5xl md:text-7xl lg:text-8xl text-neutral-900"
            >
              <span className="text-brand-orange">Our</span>{" "}
              <span className="text-brand-green italic">Products</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="body-elegant text-base md:text-lg text-neutral-600 mt-6 max-w-xl mx-auto"
            >
              Five signature fruit drinks and Salar Bottled Water — crafted
              with natural ingredients in Islamabad.
            </motion.p>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center justify-center gap-8 md:gap-12 mt-10"
            >
              {[
                { v: "5", l: "Flavours" },
                { v: "12+", l: "Variants" },
                { v: "100%", l: "Natural" },
              ].map((s, i) => (
                <div
                  key={s.l}
                  className="flex items-center gap-8 md:gap-12"
                >
                  {i > 0 && (
                    <div className="h-10 w-px bg-neutral-300" />
                  )}
                  <div className="text-center">
                    <div className="font-display text-2xl md:text-3xl font-bold text-neutral-900">
                      {s.v}
                    </div>
                    <div className="text-[10px] tracking-wider uppercase font-semibold text-neutral-500 mt-1">
                      {s.l}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero image strip — small, animated */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 grid grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 max-w-3xl mx-auto"
          >
            {products.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0.8, rotate: i % 2 ? -5 : 5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.6 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ scale: 1.05, y: -8 }}
                className={`relative aspect-square overflow-hidden shadow-lg ${
                  i % 2 === 0 ? "rounded-[1.5rem]" : "blob-1"
                }`}
                style={{ boxShadow: `0 8px 24px ${p.color}25` }}
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 33vw, 20vw"
                  className="object-cover"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PREMIUM SCROLL SHOWCASE (alternating, small images, smooth) ── */}
      <section className="relative">
        <div className="text-center pt-20 pb-4 max-w-[1200px] mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-px bg-orange-500" />
            <span className="eyebrow text-orange-600">Signature Range</span>
            <div className="w-10 h-px bg-orange-500" />
          </div>
          <h2 className="heading-md text-3xl md:text-5xl text-neutral-900">
            <span className="text-brand-orange">Five flavours.</span>{" "}
            <span className="text-brand-green italic">One promise.</span>
          </h2>
          <p className="body-elegant text-sm md:text-base text-neutral-600 max-w-md mx-auto mt-4">
            Scroll through to discover each carefully crafted bottle in the
            Salar collection.
          </p>
        </div>

        {products.map((p, i) => (
          <FeatureRow
            key={p.id}
            product={p}
            index={i}
            onOpen={setSelected}
          />
        ))}
      </section>

      {/* ── FILTERABLE GRID ── */}
      <section className="py-20 md:py-24 bg-cream">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-px bg-orange-500" />
              <span className="eyebrow text-orange-600">Catalogue</span>
              <div className="w-10 h-px bg-orange-500" />
            </div>
            <h2 className="heading-md text-3xl md:text-5xl text-neutral-900">
              <span className="text-brand-orange">Browse the</span>{" "}
              <span className="text-brand-green italic">full range</span>
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-6 py-2.5 rounded-full text-[11px] tracking-wider uppercase font-bold transition-all duration-500 ${
                  activeFilter === f
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-300 scale-105"
                    : "bg-white text-neutral-700 border border-neutral-200 hover:border-orange-400 hover:text-orange-600"
                }`}
              >
                {f}
              </button>
            ))}
          </motion.div>

          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <CompactCard
                  key={p.id}
                  product={p}
                  index={i}
                  onClick={() => setSelected(p)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { v: "ISO", l: "22000:2018 Certified" },
              { v: "HACCP", l: "Compliant" },
              { v: "GMP", l: "Approved" },
              { v: "100%", l: "Lab-Tested Quality" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-warm-soft rounded-3xl p-6 text-center border border-neutral-100"
              >
                <div className="font-display text-2xl md:text-3xl font-bold text-brand-orange">
                  {s.v}
                </div>
                <div className="text-[10px] tracking-wider uppercase font-bold text-neutral-500 mt-2">
                  {s.l}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MODAL ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-white rounded-[2rem] overflow-hidden max-w-md w-full shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-60 md:h-72">
                <Image
                  src={selected.image}
                  alt={selected.name}
                  fill
                  sizes="448px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ background: selected.color }}
                />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm hover:bg-orange-500 hover:text-white flex items-center justify-center text-neutral-700 transition-colors shadow-lg"
                  aria-label="Close"
                >
                  <CloseIcon size={16} />
                </button>
                <div className="absolute bottom-4 left-5 right-5">
                  <span
                    className="inline-block px-3 py-1 rounded-full bg-white/95 text-[10px] tracking-wider uppercase font-bold mb-2"
                    style={{ color: selected.color }}
                  >
                    {selected.shortName}
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl text-white">
                    {selected.name}
                  </h2>
                </div>
              </div>
              <div className="p-6 md:p-8">
                <p className="body-elegant text-sm md:text-base text-neutral-700 mb-6">
                  {selected.description}
                </p>
                <div className="mb-7">
                  <div className="text-[10px] tracking-wider uppercase font-bold text-neutral-500 mb-3">
                    Available Sizes
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.sizes.map((size) => (
                      <span
                        key={size}
                        className="text-xs px-3.5 py-1.5 rounded-full font-bold border"
                        style={{
                          borderColor: selected.color,
                          color: selected.color,
                          background: `${selected.color}10`,
                        }}
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href="/contact"
                  onClick={() => setSelected(null)}
                  className="flex items-center justify-between gap-4 px-6 py-3.5 rounded-full text-white font-bold text-sm shadow-xl hover:opacity-90 transition-opacity"
                  style={{
                    background: `linear-gradient(to right, ${selected.color}, ${selected.accentColor})`,
                  }}
                >
                  Inquire Now
                  <ArrowUpRightIcon size={14} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
