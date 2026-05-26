"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    no: "01",
    title: "Source",
    desc: "Premium fruits sourced from trusted farms across Pakistan, ensuring freshness from the ground up.",
    image: "/3de80484-a5b4-454b-b1a8-810cb6a75350.jpg",
    color: "from-green-400 to-emerald-500",
  },
  {
    no: "02",
    title: "Process",
    desc: "Treated in our ISO 22000 certified facility using state-of-the-art equipment and protocols.",
    image: "/c7450ac3-d7b6-4b96-b66f-d0c0c9839c17.jpg",
    color: "from-blue-400 to-sky-500",
  },
  {
    no: "03",
    title: "Test",
    desc: "Every batch undergoes rigorous lab testing for colour, clarity, taste, and safety standards.",
    image: "/27478b84-efd9-4f11-b0d5-b443e6913be6.jpg",
    color: "from-purple-400 to-indigo-500",
  },
  {
    no: "04",
    title: "Bottle",
    desc: "Filled and sealed in a hygienic environment under strict HACCP and GMP guidelines.",
    image: "/87a32db1-5512-445e-9357-2bf4809e798f.jpg",
    color: "from-orange-400 to-amber-500",
  },
];

export default function ProcessSection() {
  return (
    <section className="relative py-28 bg-white overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-orange-50 blob-1 blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-50" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Our Process"
          title="From orchard"
          highlight="to bottle"
          subtitle="A four-step journey of dedication, precision, and care — every step under our watchful eye."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.no}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Image with rounded curve */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] md:rounded-[2.5rem] shadow-xl shadow-neutral-200">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Number badge */}
                <div
                  className={`absolute top-5 right-5 w-14 h-14 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-display text-lg font-bold shadow-xl`}
                >
                  {step.no}
                </div>

                {/* Title overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-display text-3xl text-white">
                    {step.title}
                  </h3>
                  <div className="w-10 h-0.5 bg-white mt-3" />
                </div>
              </div>

              <p className="body-elegant text-sm text-neutral-600 mt-6 px-2">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
