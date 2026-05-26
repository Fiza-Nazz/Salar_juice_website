"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  LeafIcon,
  ShieldIcon,
  FactoryIcon,
  AwardIcon,
} from "./Icons";

const features = [
  {
    Icon: LeafIcon,
    title: "Natural Source",
    desc: "Premium fruits sourced from trusted growers across Pakistan.",
    color: "from-green-400 to-emerald-500",
  },
  {
    Icon: FactoryIcon,
    title: "Hygienic Plant",
    desc: "State-of-the-art ISO 22000 certified facility in Islamabad.",
    color: "from-orange-400 to-amber-500",
  },
  {
    Icon: ShieldIcon,
    title: "Quality Tested",
    desc: "Every batch lab-tested under HACCP and GMP standards.",
    color: "from-blue-400 to-indigo-500",
  },
  {
    Icon: AwardIcon,
    title: "Trusted Brand",
    desc: "A premium label by Mohsin Food & Beverages.",
    color: "from-yellow-400 to-orange-500",
  },
];

export default function BrandIntro() {
  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* Soft pastel blob */}
      <div className="absolute top-20 -right-32 w-[400px] h-[400px] bg-orange-100/60 blob-2 blur-3xl" />
      <div className="absolute bottom-20 -left-32 w-[400px] h-[400px] bg-green-100/60 blob-3 blur-3xl" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* LEFT — Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-px bg-orange-500" />
              <span className="eyebrow text-orange-600">The House of Salar</span>
            </div>

            <h2 className="heading-md text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              <span className="text-brand-orange">A brand born of</span>
              <br />
              <span className="text-brand-green italic">pure dedication</span>
            </h2>

            <div className="mt-8 space-y-5 max-w-xl">
              <p className="body-elegant text-lg text-neutral-700">
                Salar Juice, a premium label by{" "}
                <span className="text-orange-600 font-semibold">
                  Mohsin Food & Beverages
                </span>
                , is dedicated to providing the purest refreshment. Our
                philosophy of{" "}
                <em className="text-green-700 font-medium">
                  &quot;Freshness in Every Sip&quot;
                </em>{" "}
                guides us from sourcing the finest ingredients to careful
                preparation.
              </p>
              <p className="body-elegant text-base text-neutral-500">
                From the lush orchards of Pakistan to our hygienic production
                facility in Islamabad — every bottle carries a promise of
                authentic taste and lab-tested quality.
              </p>
            </div>

            <Link
              href="/about"
              className="mt-10 inline-flex items-center gap-4 group"
            >
              <span className="text-sm font-semibold tracking-wider uppercase text-neutral-900 group-hover:text-orange-600 transition-colors duration-500">
                Read Our Story
              </span>
              <div className="w-12 h-12 rounded-full border-2 border-neutral-300 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center transition-all duration-500">
                <ArrowUpRightIcon size={16} />
              </div>
            </Link>
          </motion.div>

          {/* RIGHT — Curved image collage */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative h-[400px] sm:h-[480px] md:h-[520px]"
          >
            {/* Main blob image */}
            <div className="absolute top-0 left-0 w-[72%] h-[68%] blob-1 overflow-hidden shadow-2xl shadow-orange-200/50">
              <Image
                src="/about_image.png.jpg"
                alt="Salar Production"
                fill
                sizes="(max-width: 1024px) 70vw, 400px"
                className="object-cover"
              />
            </div>

            {/* Secondary circle */}
            <div className="absolute bottom-0 right-0 w-[52%] h-[52%] rounded-full overflow-hidden border-8 border-white shadow-2xl shadow-green-200/50">
              <Image
                src="/924affb1-7739-4783-8a08-266c72ed07eb.jpg"
                alt="Salar Beverages Facility"
                fill
                sizes="(max-width: 1024px) 50vw, 300px"
                className="object-cover"
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute top-4 right-8 glass-card px-5 py-3 rounded-2xl animate-float-soft"
            >
              <div className="text-[10px] text-orange-600 font-bold tracking-widest uppercase">
                Since Day One
              </div>
              <div className="font-display text-base text-neutral-900 mt-0.5">
                Mohsin Food & Beverages
              </div>
            </motion.div>

            {/* Decorative dots */}
            <div className="absolute -bottom-2 left-4 w-3 h-3 rounded-full bg-orange-400 animate-float-delay" />
            <div className="absolute top-1/2 -left-2 w-4 h-4 rounded-full bg-green-400 animate-float-soft" />
          </motion.div>
        </div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((f, i) => {
            const Icon = f.Icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-7 border border-neutral-100 shadow-lg shadow-neutral-100/50 hover:shadow-2xl hover:shadow-orange-100 transition-all duration-500"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-5 shadow-lg`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-xl text-neutral-900 mb-2">
                  {f.title}
                </h3>
                <p className="body-elegant text-sm text-neutral-500">{f.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
