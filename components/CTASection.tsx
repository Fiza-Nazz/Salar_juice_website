"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRightIcon, PhoneIcon, MailIcon } from "./Icons";

export default function CTASection() {
  return (
    <section className="relative py-28 overflow-hidden bg-white">
      {/* Hero pastel background */}
      <div className="absolute inset-0 bg-hero-pastel" />

      {/* Floating decorative image */}
      <div className="absolute top-10 right-10 w-44 h-44 lg:w-52 lg:h-52 blob-1 overflow-hidden opacity-90 hidden lg:block animate-float-soft">
        <Image
          src="/3de80484-a5b4-454b-b1a8-810cb6a75350.jpg"
          alt=""
          fill
          sizes="208px"
          className="object-cover"
        />
      </div>
      <div className="absolute bottom-10 left-10 w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden opacity-80 hidden lg:block animate-float-delay border-8 border-white shadow-2xl">
        <Image
          src="/a726f860-ab57-43ce-85cb-e44902cc3c4f.jpg"
          alt=""
          fill
          sizes="160px"
          className="object-cover"
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-orange-500" />
            <span className="eyebrow text-orange-600">Get in Touch</span>
            <div className="w-12 h-px bg-orange-500" />
          </div>

          <h2 className="heading-xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-neutral-900">
            <span className="text-brand-orange">Experience real</span>
            <br />
            <span className="text-brand-green italic">freshness today</span>
          </h2>

          <p className="body-elegant text-lg text-neutral-600 mt-8 max-w-xl mx-auto">
            For bulk orders, distributorship, or simply to taste the difference
            — get in touch with Mohsin Food & Beverages.
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-9 py-5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-sm shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 hover:scale-105 active:scale-95 transition-all duration-500"
            >
              Contact Us Today
              <ArrowUpRightIcon
                size={16}
                className="group-hover:rotate-45 transition-transform duration-500"
              />
            </Link>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-neutral-900 font-semibold text-sm relative"
            >
              View All Products
              <span className="block w-0 group-hover:w-full h-0.5 bg-orange-500 absolute bottom-0 left-0 transition-all duration-500" />
            </Link>
          </div>

          {/* Quick contact cards */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            <a
              href="tel:03334290029"
              className="group bg-white rounded-3xl px-6 py-5 border border-neutral-100 shadow-lg shadow-neutral-200/40 hover:shadow-xl hover:shadow-orange-200/60 hover:-translate-y-1 transition-all duration-500 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white shadow-lg shrink-0">
                <PhoneIcon size={20} />
              </div>
              <div className="text-left">
                <div className="text-[10px] tracking-wider uppercase font-bold text-neutral-500 mb-0.5">
                  Call Us
                </div>
                <div className="text-neutral-900 font-semibold group-hover:text-orange-600 transition-colors">
                  0333-4290029
                </div>
              </div>
            </a>
            <a
              href="mailto:mohsinfoodbeverage29@gmail.com"
              className="group bg-white rounded-3xl px-6 py-5 border border-neutral-100 shadow-lg shadow-neutral-200/40 hover:shadow-xl hover:shadow-orange-200/60 hover:-translate-y-1 transition-all duration-500 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-white shadow-lg shrink-0">
                <MailIcon size={20} />
              </div>
              <div className="text-left">
                <div className="text-[10px] tracking-wider uppercase font-bold text-neutral-500 mb-0.5">
                  Email Us
                </div>
                <div className="text-neutral-900 font-semibold text-xs group-hover:text-orange-600 transition-colors break-all">
                  mohsinfoodbeverage29@gmail.com
                </div>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
