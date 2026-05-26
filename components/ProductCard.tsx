"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Product } from "./productsData";
import { ArrowUpRightIcon } from "./Icons";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10 }}
      className="group relative h-full bg-white rounded-[2rem] overflow-hidden shadow-lg shadow-neutral-200/60 hover:shadow-2xl hover:shadow-orange-200/60 transition-all duration-500 border border-neutral-100"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1280px) 30vw, 320px"
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />

        {/* Color top bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1.5"
          style={{ background: product.color }}
        />

        {/* Number tag */}
        <div
          className="absolute top-5 left-5 w-12 h-12 rounded-full flex items-center justify-center text-white font-display text-base font-bold shadow-lg"
          style={{ background: product.color }}
        >
          0{index + 1}
        </div>

        {/* Category */}
        <div className="absolute top-5 right-5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[10px] tracking-wider uppercase font-bold text-neutral-700 shadow-md">
          {product.id === "water" ? "Water" : "Fruit Drink"}
        </div>
      </div>

      {/* Content */}
      <div className="p-7 space-y-5">
        <div>
          <h3 className="font-display text-2xl text-neutral-900 mb-2 group-hover:text-orange-600 transition-colors duration-500">
            {product.name}
          </h3>
          <p className="body-elegant text-sm text-neutral-500 line-clamp-2">
            {product.tagline}
          </p>
        </div>

        {/* Sizes */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-100">
          {product.sizes.map((size) => (
            <span
              key={size}
              className="text-[10px] tracking-wider uppercase font-bold px-2.5 py-1 rounded-full"
              style={{
                background: `${product.color}15`,
                color: product.color,
              }}
            >
              {size}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="/products"
          className="flex items-center justify-between pt-5 border-t border-neutral-100 group/cta"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-neutral-900 group-hover/cta:text-orange-600 transition-colors duration-500">
            View Details
          </span>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transition-all duration-500 group-hover/cta:scale-110"
            style={{ background: product.color }}
          >
            <ArrowUpRightIcon size={14} />
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
