"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { StarIcon, QuoteIcon } from "./Icons";

const testimonials = [
  {
    name: "Ahmed Raza",
    role: "Loyal Customer",
    initials: "AR",
    color: "from-orange-400 to-yellow-500",
    rating: 5,
    text: "The mango drink tastes exactly like biting into a real, ripe mango. Easily the most authentic fruit drink I have ever had in Pakistan.",
  },
  {
    name: "Sara Khan",
    role: "Health Enthusiast",
    initials: "SK",
    color: "from-green-400 to-emerald-500",
    rating: 5,
    text: "Salar Lychee is on another level — the flavour is genuine, not too sweet, and the quality is consistent. It has become a daily favourite.",
  },
  {
    name: "Bilal Mehmood",
    role: "Business Owner",
    initials: "BM",
    color: "from-blue-400 to-indigo-500",
    rating: 5,
    text: "We stock Salar in our office and the team loves it. Excellent quality, beautiful packaging, and the taste is consistently superb.",
  },
  {
    name: "Fatima Ali",
    role: "Mother of Three",
    initials: "FA",
    color: "from-pink-400 to-rose-500",
    rating: 5,
    text: "My children adore the Peach drink — no artificial taste, just pure fruit flavour. I feel confident giving them Salar products every day.",
  },
  {
    name: "Usman Tariq",
    role: "Restaurant Owner",
    initials: "UT",
    color: "from-red-400 to-orange-500",
    rating: 5,
    text: "Anaar fruit drink is our best-selling beverage. Customers love the rich, authentic pomegranate flavour. Salar quality never disappoints.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-28 bg-warm-soft overflow-hidden">
      <div className="absolute top-20 -left-32 w-[400px] h-[400px] bg-orange-100 blob-3 blur-3xl opacity-50" />
      <div className="absolute bottom-20 -right-32 w-[400px] h-[400px] bg-green-100 blob-2 blur-3xl opacity-50" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved across"
          highlight="Pakistan"
          subtitle="Thousands of satisfied customers — from families to restaurants and businesses."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16"
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={28}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            breakpoints={{
              768: { slidesPerView: 2 },
              1280: { slidesPerView: 3 },
            }}
            className="!pb-16"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i} className="!h-auto">
                <div className="h-full bg-white rounded-[2rem] p-9 border border-neutral-100 shadow-lg shadow-neutral-200/40 hover:shadow-2xl hover:shadow-orange-100 transition-all duration-500 group">
                  <QuoteIcon
                    size={40}
                    className="text-orange-200 mb-5 group-hover:text-orange-400 transition-colors duration-500"
                  />

                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <StarIcon key={si} size={16} className="text-yellow-400" />
                    ))}
                  </div>

                  <p className="body-elegant text-neutral-700 leading-relaxed mb-8">
                    &ldquo;{t.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-4 pt-6 border-t border-neutral-100">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-display font-bold text-sm shadow-lg`}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-display text-base text-neutral-900">
                        {t.name}
                      </div>
                      <div className="text-[10px] tracking-wider uppercase font-semibold text-neutral-500 mt-0.5">
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
