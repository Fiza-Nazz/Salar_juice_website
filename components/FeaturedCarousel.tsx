"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";
import { products } from "./productsData";

export default function FeaturedCarousel() {
  return (
    <section className="relative py-28 bg-warm-soft overflow-hidden">
      {/* Soft blobs */}
      <div className="absolute top-20 -left-32 w-[400px] h-[400px] bg-orange-100 blob-3 blur-3xl opacity-60" />
      <div className="absolute bottom-20 -right-32 w-[400px] h-[400px] bg-green-100 blob-2 blur-3xl opacity-60" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <SectionHeading
            eyebrow="Our Range"
            title="The Salar"
            highlight="Collection"
            centered={false}
          />
          <p className="body-elegant text-neutral-600 max-w-sm">
            Five signature flavours — each crafted with care, bottled with
            pride, and made for those who appreciate the finer things.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={28}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="!pb-16 !overflow-visible"
          >
            {products.map((product, i) => (
              <SwiperSlide key={product.id} className="!h-auto">
                <ProductCard product={product} index={i} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
