"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  variant?: "warm" | "green" | "tropical" | "split";
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  centered = true,
  variant = "split",
}: SectionHeadingProps) {
  const titleClass =
    variant === "split" ? "text-brand-orange" : "text-neutral-900";
  const gradClass =
    variant === "warm"
      ? "gradient-text-warm"
      : variant === "green"
      ? "gradient-text-green"
      : variant === "split"
      ? "text-brand-green"
      : "gradient-text-tropical";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-3xl ${centered ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-3 mb-5 ${
            centered ? "justify-center" : ""
          }`}
        >
          <div className="w-10 h-px bg-orange-500" />
          <span className="eyebrow text-orange-600">{eyebrow}</span>
          <div className="w-10 h-px bg-orange-500" />
        </div>
      )}

      <h2 className="heading-md text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
        <span className={titleClass}>{title}</span>
        {highlight && (
          <>
            <br />
            <span className={`${gradClass} italic`}>{highlight}</span>
          </>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-6 body-elegant text-base md:text-lg text-neutral-600 max-w-2xl ${
            centered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
