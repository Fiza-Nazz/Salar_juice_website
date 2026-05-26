"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "./productsData";
import { ArrowUpRightIcon } from "./Icons";

function ProductRow({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 0.95]);
  const imgRotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const textY = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const isReverse = index % 2 === 1;
  const blobColors = [
    "bg-orange-100",
    "bg-rose-100",
    "bg-emerald-100",
    "bg-red-100",
    "bg-blue-100",
  ];
  const bgColor = blobColors[index % blobColors.length];

  return (
    <div
      ref={rowRef}
      className="relative py-16 md:py-20 lg:py-24 flex items-center"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center`}
        >
          {/* IMAGE COLUMN — smaller, premium */}
          <motion.div
            style={{ scale: imgScale, rotate: imgRotate }}
            className={`lg:col-span-5 relative mx-auto w-full max-w-[380px] aspect-[4/5] ${
              isReverse ? "lg:order-2" : ""
            }`}
          >
            {/* Color blob behind image */}
            <motion.div
              style={{ y: blobY }}
              className={`absolute -inset-6 ${bgColor} blob-1 blur-2xl opacity-70`}
            />

            {/* Main image */}
            <div className="absolute inset-0 blob-2 overflow-hidden shadow-2xl premium-shadow">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-cover"
              />
            </div>

            {/* Number tag */}
            <div
              className="absolute -top-3 -left-3 w-16 h-16 rounded-full flex items-center justify-center font-display text-2xl font-bold text-white shadow-2xl"
              style={{ background: product.color }}
            >
              0{index + 1}
            </div>
          </motion.div>

          {/* TEXT COLUMN */}
          <motion.div
            style={{ y: textY }}
            className={`lg:col-span-7 ${isReverse ? "lg:order-1" : ""}`}
          >
            <div className="flex items-center gap-3 mb-5">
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

            <h3 className="heading-md text-4xl md:text-5xl text-neutral-900 mb-6">
              {product.name}
            </h3>

            <p className="body-elegant text-base text-neutral-600 mb-8">
              {product.description}
            </p>

            {/* Sizes */}
            <div className="mb-10">
              <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-neutral-500 mb-3">
                Available Sizes
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <span
                    key={size}
                    className="text-xs px-4 py-2 rounded-full font-semibold border-2"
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

            {/* CTA */}
            <Link
              href="/products"
              className="inline-flex items-center gap-4 group"
            >
              <span className="text-sm font-semibold tracking-wider uppercase text-neutral-900 group-hover:opacity-80 transition-opacity duration-500">
                View Product
              </span>
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-500 group-hover:scale-110"
                style={{ background: product.color }}
              >
                <ArrowUpRightIcon size={16} />
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  return (
    <section className="relative bg-white py-20 overflow-hidden">
      {/* Header */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-px bg-orange-500" />
              <span className="eyebrow text-orange-600">Range</span>
            </div>
            <h2 className="heading-md text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              <span className="text-brand-orange">Each bottle, a</span>
              <br />
              <span className="text-brand-green italic">signature.</span>
            </h2>
          </div>
          <p className="body-elegant text-neutral-600 max-w-sm">
            Five carefully crafted flavours — each with its own character,
            its own personality, its own promise of freshness.
          </p>
        </div>
      </div>

      {/* Scroll rows */}
      <div className="space-y-0">
        {products.map((p, i) => (
          <ProductRow key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
