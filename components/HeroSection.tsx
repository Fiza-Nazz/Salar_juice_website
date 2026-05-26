"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { ArrowRightIcon, SparkleIcon } from "./Icons";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const blob1Y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-hero-pastel pt-28 pb-16"
    >
      {/* Animated decorative blobs */}
      <motion.div
        style={{ y: blob1Y }}
        className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-orange-300/30 blob-1 blur-3xl animate-blob"
      />
      <motion.div
        style={{ y: blob2Y }}
        className="absolute -bottom-32 -right-20 w-[500px] h-[500px] bg-emerald-300/30 blob-2 blur-3xl animate-blob"
      />
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-yellow-200/30 blob-3 blur-3xl -translate-x-1/2 -translate-y-1/2 animate-blob" />

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #d4d4d4 0.5px, transparent 0.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[80vh]">

          {/* LEFT: Text */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-7 relative z-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white shadow-lg shadow-orange-100/50 border border-orange-100"
            >
              <SparkleIcon size={14} className="text-orange-500" />
              <span className="eyebrow text-orange-600 text-[10px]">
                Premium Beverage Brand
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="heading-xl text-[clamp(2.75rem,7vw,6rem)] mt-8 text-neutral-900"
            >
              <span className="text-brand-orange">Freshness In</span>
              <br />
              <span className="text-brand-green italic">Every Sip</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="body-elegant text-lg md:text-xl text-neutral-600 mt-8 max-w-xl"
            >
              Premium fruit drinks crafted with natural ingredients and
              authentic taste — a refreshing experience by Salar Juice.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <Link
                href="/products"
                className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-orange-500/30 hover:shadow-2xl hover:shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all duration-500"
              >
                Explore Products
                <ArrowRightIcon
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-500"
                />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-neutral-900 font-semibold text-sm relative"
              >
                Contact Us
                <span className="block w-0 group-hover:w-full h-0.5 bg-orange-500 absolute bottom-0 left-0 transition-all duration-500" />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="mt-12 flex items-center gap-4 sm:gap-8 md:gap-10"
            >
              {[
                { v: "5+", l: "Flavors" },
                { v: "100%", l: "Natural" },
                { v: "1M+", l: "Happy Sips" },
              ].map((s, i) => (
                <div key={s.l} className="flex items-center gap-4 sm:gap-8 md:gap-10">
                  {i > 0 && (
                    <div className="h-10 w-px bg-gradient-to-b from-transparent via-neutral-300 to-transparent" />
                  )}
                  <div>
                    <div className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900">
                      {s.v}
                    </div>
                    <div className="text-[10px] sm:text-xs md:text-sm text-neutral-500 mt-1 font-medium tracking-wide">
                      {s.l}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT: Real bottle image with curved shapes */}
          <motion.div
            style={{ y: imgY, rotate: imgRotate }}
            className="lg:col-span-5 relative h-[440px] md:h-[520px] hidden lg:block"
          >
            {/* Main blob image — mango lifestyle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-4 right-4 w-[340px] h-[440px] blob-1 overflow-hidden shadow-2xl shadow-orange-300/40 animate-float-soft"
            >
              <Image
                src="/a726f860-ab57-43ce-85cb-e44902cc3c4f.jpg"
                alt="Salar Mango Drink"
                fill
                sizes="(max-width: 1024px) 0px, 340px"
                className="object-cover"
                priority
              />
            </motion.div>

            {/* Smaller circular image overlay — bottles */}
            <motion.div
              initial={{ opacity: 0, x: -40, y: 40 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="absolute bottom-4 -left-2 w-36 h-36 rounded-full overflow-hidden border-4 border-white shadow-2xl shadow-green-300/40 animate-float-delay"
            >
              <Image
                src="/3de80484-a5b4-454b-b1a8-810cb6a75350.jpg"
                alt="Salar Fruits"
                fill
                sizes="144px"
                className="object-cover"
              />
            </motion.div>

            {/* Floating leaf/decoration tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute top-10 -left-6 glass-card px-5 py-3 rounded-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 17.5C2.5 14 2.5 9 6 5.5c2-2 5-2.8 7.5-2.3.9.2 1.7.5 2.5 1 .5.3.5 1 0 1.3-2.6 2.2-4.3 5.5-4.4 9.2 0 1.3-.2 2.6-.4 3.7-.1.6-.9.8-1.4.4l-3.8-1.3z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 font-semibold tracking-wider uppercase">
                    Pure
                  </div>
                  <div className="text-sm font-bold text-neutral-900">
                    Natural Source
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating "Award" tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute bottom-20 -right-4 glass-card px-5 py-3 rounded-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="9" r="6" />
                    <path d="M8 14l-2 8 6-3 6 3-2-8" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 font-semibold tracking-wider uppercase">
                    Premium
                  </div>
                  <div className="text-sm font-bold text-neutral-900">
                    ISO Certified
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tiny decorative circle */}
            <div className="absolute top-1/2 left-8 w-3 h-3 rounded-full bg-yellow-400 animate-float-slow" />
            <div className="absolute top-20 right-20 w-4 h-4 rounded-full bg-orange-400 animate-float-delay" />
          </motion.div>

          {/* Mobile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="lg:hidden relative h-72 w-full"
          >
            <div className="absolute inset-0 blob-1 overflow-hidden shadow-2xl shadow-orange-200">
              <Image
                src="/a726f860-ab57-43ce-85cb-e44902cc3c4f.jpg"
                alt="Salar Mango"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-neutral-400">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-orange-400 to-transparent relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 right-0 h-4 bg-orange-500"
            animate={{ y: [0, 35, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
