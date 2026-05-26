"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

const galleryItems = [
  {
    src: "/669dd323-f8ac-4afd-880b-9105109204f1.jpg",
    label: "Mango Fruit Drink",
    span: "md:col-span-2 md:row-span-2",
    shape: "rounded-[2.5rem]",
  },
  {
    src: "/a43e3208-9a54-48d3-8b1b-945f68fabf58.jpg",
    label: "Peach Fruit Drink",
    span: "",
    shape: "blob-1",
  },
  {
    src: "/a1005e4f-3b54-442d-b1e5-e2392666953c.jpg",
    label: "Lychee Fruit Drink",
    span: "",
    shape: "rounded-[2rem]",
  },
  {
    src: "/933119f2-5483-4e55-ae59-cbf9218e8947.jpg",
    label: "Anaar Fruit Drink",
    span: "",
    shape: "blob-2",
  },
  {
    src: "/7c2bd49a-fdfd-4c32-b123-188e959205ea.jpg",
    label: "Salar Water 1.5L",
    span: "",
    shape: "rounded-full",
  },
  {
    src: "/678f423a-9149-4012-8601-683f387753a1.jpg",
    label: "2 Litre Range",
    span: "md:col-span-2",
    shape: "rounded-[2rem]",
  },
  {
    src: "/a726f860-ab57-43ce-85cb-e44902cc3c4f.jpg",
    label: "Mango Lifestyle",
    span: "",
    shape: "blob-3",
  },
  {
    src: "/5f67ea3a-4dec-4baa-beb2-5349c0d20518.jpg",
    label: "Full Salar Range",
    span: "md:col-span-2",
    shape: "rounded-[2rem]",
  },
];

export default function ProductGallery() {
  return (
    <section className="relative py-28 bg-white overflow-hidden">
      <div className="absolute top-1/3 -left-32 w-[400px] h-[400px] bg-orange-100 blob-1 blur-3xl opacity-50" />
      <div className="absolute bottom-1/3 -right-32 w-[400px] h-[400px] bg-green-100 blob-2 blur-3xl opacity-50" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Gallery"
          title="Every shade"
          highlight="of refreshment"
          subtitle="From 250ml everyday companions to 5L family bottles — explore the full Salar Juice range."
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[160px] sm:auto-rows-[190px] md:auto-rows-[210px]"
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, rotate: i % 2 ? -2 : 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ scale: 1.04, rotate: i % 2 ? 1 : -1 }}
              className={`${item.span} ${item.shape} relative overflow-hidden shadow-xl shadow-neutral-200/60 hover:shadow-2xl transition-shadow duration-500 group cursor-pointer`}
            >
              <Image
                src={item.src}
                alt={item.label}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                <span className="text-white text-xs font-bold tracking-wider uppercase bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
