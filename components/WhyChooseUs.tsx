"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import {
  LeafIcon,
  SparkleIcon,
  FactoryIcon,
  DropletIcon,
  AwardIcon,
} from "./Icons";

const reasons = [
  {
    Icon: LeafIcon,
    number: "01",
    title: "Natural Ingredients",
    desc: "We source only premium fruits — no artificial flavours, no compromises.",
    color: "from-green-400 to-emerald-500",
    bg: "bg-green-50",
  },
  {
    Icon: SparkleIcon,
    number: "02",
    title: "Premium Taste",
    desc: "Every sip delivers authentic, rich fruit flavour that stands apart.",
    color: "from-orange-400 to-amber-500",
    bg: "bg-orange-50",
  },
  {
    Icon: FactoryIcon,
    number: "03",
    title: "Hygienic Production",
    desc: "State-of-the-art facility under ISO 22000, HACCP and GMP standards.",
    color: "from-blue-400 to-indigo-500",
    bg: "bg-blue-50",
  },
  {
    Icon: DropletIcon,
    number: "04",
    title: "Refreshing Experience",
    desc: "From the first sip to the last drop — unmatched refreshment.",
    color: "from-purple-400 to-violet-500",
    bg: "bg-purple-50",
  },
  {
    Icon: AwardIcon,
    number: "05",
    title: "Trusted Quality",
    desc: "A brand trusted by families across Pakistan for consistent excellence.",
    color: "from-yellow-400 to-orange-500",
    bg: "bg-yellow-50",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-28 bg-cream overflow-hidden">
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Pursuit of"
          highlight="excellence"
          subtitle="We set the benchmark for quality, taste and freshness in every bottle we produce."
        />

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
          {reasons.map((r, i) => {
            const Icon = r.Icon;
            return (
              <motion.div
                key={r.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className={`${r.bg} rounded-[2rem] p-8 border border-white shadow-lg shadow-neutral-200/40 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden`}
              >
                {/* Number bg */}
                <span className="absolute top-6 right-6 font-display text-5xl font-bold text-neutral-200 group-hover:text-neutral-300 transition-colors duration-500">
                  {r.number}
                </span>

                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center text-white shadow-lg mb-6`}
                >
                  <Icon size={24} />
                </div>

                <h3 className="font-display text-xl text-neutral-900 mb-2">
                  {r.title}
                </h3>
                <p className="body-elegant text-sm text-neutral-600">
                  {r.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
