"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import {
  TargetIcon, TelescopeIcon, LeafIcon, ShieldIcon, HeartIcon, HandshakeIcon, ArrowUpRightIcon,
} from "@/components/Icons";
import Link from "next/link";

const stats = [
  { value: "5", label: "Premium Flavours", color: "from-orange-400 to-yellow-500" },
  { value: "100%", label: "Natural Source", color: "from-green-400 to-emerald-500" },
  { value: "ISO", label: "22000 Certified", color: "from-blue-400 to-indigo-500" },
  { value: "1000+", label: "Trusted Customers", color: "from-red-400 to-rose-500" },
];

const team = [
  { name: "Mr. Mohsin Raza", role: "Founder & Owner", image: "/owner.png.jpg", bio: "Visionary founder of Mohsin Food & Beverages, dedicated to bringing the finest natural beverage experience to Pakistan.", color: "from-orange-400 to-amber-500" },
  { name: "General Manager", role: "Operations Lead", image: "/general_manager.png.jpg", bio: "Leading operations at Salar Beverages, Islamabad — ensuring quality, efficiency, and growth across all departments.", color: "from-blue-400 to-indigo-500" },
  { name: "Quality Manager", role: "Head of Quality", image: "/quality_control_manager.png.jpg", bio: "Overseeing strict quality protocols in our ISO-certified lab — ensuring every bottle meets international standards.", color: "from-green-400 to-emerald-500" },
];

const timeline = [
  { year: "Foundation", title: "Mohsin Food & Beverages Established", desc: "The journey began with a vision to deliver premium quality fruit beverages to Pakistani consumers." },
  { year: "Brand Launch", title: "Salar Juice Born", desc: "The Salar Juice brand was created with the motto 'Freshness in Every Sip' — setting a new standard." },
  { year: "Expansion", title: "Range Growth", desc: "Extended our product lineup to include Mango, Peach, Lychee, Anaar drinks, and pure bottled water." },
  { year: "Today", title: "Premium Standard", desc: "Operating from Islamabad under ISO 22000:2018, HACCP, and GMP certifications — serving customers across Pakistan." },
];

const values = [
  { Icon: LeafIcon, title: "Natural First", desc: "We never compromise on natural ingredients. Every product uses authentic fruits sourced from trusted farms.", color: "from-green-400 to-emerald-500", bg: "bg-green-50" },
  { Icon: ShieldIcon, title: "Quality Tested", desc: "Every batch goes through strict quality checks before reaching your hands — ensuring consistency.", color: "from-blue-400 to-indigo-500", bg: "bg-blue-50" },
  { Icon: HeartIcon, title: "Made with Care", desc: "Our team is passionate about beverages. Every recipe is carefully crafted to maximize natural flavor.", color: "from-red-400 to-rose-500", bg: "bg-rose-50" },
  { Icon: HandshakeIcon, title: "Community First", desc: "A Pakistani brand supporting local agriculture and building partnerships across the country.", color: "from-orange-400 to-amber-500", bg: "bg-orange-50" },
];

const facilityImages = [
  { src: "/1899f1e0-b4c4-45b9-a9a0-572ae5c0541d.jpg", label: "Factory · Islamabad", span: "md:col-span-2", shape: "rounded-[2rem]" },
  { src: "/924affb1-7739-4783-8a08-266c72ed07eb.jpg", label: "Main Gate", span: "", shape: "blob-1" },
  { src: "/27478b84-efd9-4f11-b0d5-b443e6913be6.jpg", label: "Quality Lab", span: "", shape: "rounded-[2rem]" },
  { src: "/87a32db1-5512-445e-9357-2bf4809e798f.jpg", label: "Filling Machine", span: "", shape: "blob-2" },
  { src: "/c7450ac3-d7b6-4b96-b66f-d0c0c9839c17.jpg", label: "RO Water System", span: "", shape: "rounded-[2rem]" },
  { src: "/e38e0aa9-f48a-48d9-9655-4053d98fb6e3.jpg", label: "C-1 Production", span: "", shape: "blob-3" },
  { src: "/dfef8d25-1f34-4edb-b3f7-b10a9627a0cc.jpg", label: "Boiler Operations", span: "", shape: "rounded-[2rem]" },
];

export default function AboutPage() {
  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-hero-pastel">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-orange-200/40 blob-1 blur-3xl animate-blob" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-emerald-200/40 blob-2 blur-3xl animate-blob" />

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-px bg-orange-500" />
            <span className="eyebrow text-orange-600">Our Story</span>
            <div className="w-10 h-px bg-orange-500" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="heading-xl text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-neutral-900">
            <span className="text-brand-orange">About</span> <span className="text-brand-green italic">Salar.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="body-elegant text-lg text-neutral-600 mt-8 max-w-xl mx-auto">
            A premium label by Mohsin Food & Beverages — dedicated to the purest refreshment, crafted with care in Islamabad.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-px bg-orange-500" />
                <span className="eyebrow text-orange-600">Who We Are</span>
              </div>
              <h2 className="heading-md text-3xl sm:text-4xl md:text-5xl text-neutral-900">
                <span className="text-brand-orange">Crafting freshness</span>
                <br />
                <span className="text-brand-green italic">since day one</span>
              </h2>
              <div className="space-y-5 mt-8 body-elegant text-neutral-700">
                <p>
                  <span className="text-orange-600 font-semibold">Salar Juice</span>, a premium brand by{" "}
                  <span className="text-green-700 font-semibold">Mohsin Food & Beverages</span>, is dedicated to providing the purest refreshment.
                  Our motto, <em className="text-neutral-900 font-medium">&quot;Freshness in Every Sip,&quot;</em> guides us from sourcing the finest ingredients to careful preparation.
                </p>
                <p>
                  We believe every person deserves the authentic taste of nature. We use only premium-grade fruits, processed under ISO 22000:2018, HACCP, and GMP certifications — ensuring uncompromised quality.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-10">
                <Link href="/products" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-sm shadow-xl shadow-orange-500/30 hover:scale-105 transition-all duration-500">
                  Our Products
                  <ArrowUpRightIcon size={14} />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-neutral-300 text-neutral-900 font-semibold text-sm hover:border-orange-500 hover:text-orange-600 transition-all duration-500">
                  Contact Us
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="lg:col-span-6 relative h-[500px]">
              <div className="absolute top-0 left-0 w-[75%] h-[75%] blob-1 overflow-hidden shadow-2xl shadow-orange-200/50">
                <Image src="/about_image.png.jpg" alt="About" fill className="object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-[55%] h-[55%] rounded-full overflow-hidden border-8 border-white shadow-2xl shadow-green-200/50">
                <Image src="/c791a313-4b39-4d2f-8666-2a312eb48631.jpg" alt="" fill className="object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-warm-soft">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-8 text-center shadow-lg shadow-neutral-200/40 border border-neutral-100">
                <div className={`text-5xl md:text-6xl font-display font-bold bg-gradient-to-br ${s.color} bg-clip-text text-transparent`}>{s.value}</div>
                <div className="text-xs tracking-wider uppercase font-bold text-neutral-500 mt-2">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionHeading eyebrow="Purpose" title="Mission &" highlight="Vision" subtitle="Every drop of Salar Juice carries a purpose — to deliver nature's best to your glass." />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-[2.5rem] p-12 border border-orange-100">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-white shadow-lg mb-6">
                <TargetIcon size={28} />
              </div>
              <h3 className="font-display text-3xl text-neutral-900 mb-5">Mission</h3>
              <p className="body-elegant text-neutral-600">To provide every Pakistani consumer with the most authentic, natural and refreshing beverage experience — crafted with premium ingredients, hygienic processes, and genuine care for quality.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }}
              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-[2.5rem] p-12 border border-green-100">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white shadow-lg mb-6">
                <TelescopeIcon size={28} />
              </div>
              <h3 className="font-display text-3xl text-neutral-900 mb-5">Vision</h3>
              <p className="body-elegant text-neutral-600">To become the leading premium beverage brand in Pakistan — recognized for our commitment to natural ingredients, consistent quality, and refreshing taste that embodies &quot;Freshness in Every Sip.&quot;</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-cream">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionHeading eyebrow="Our Team" title="The people behind" highlight="Salar Juice" subtitle="A passionate team committed to delivering the finest beverage experience." />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-[2rem] overflow-hidden border border-neutral-100 shadow-lg shadow-neutral-200/40 hover:shadow-2xl transition-all duration-500 group">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image src={m.image} alt={m.name} fill className="object-cover object-top transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className={`inline-block px-3 py-1.5 text-[10px] tracking-wider uppercase font-bold text-white rounded-full bg-gradient-to-r ${m.color} shadow-lg`}>
                      {m.role}
                    </span>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl text-neutral-900 mb-3">{m.name}</h3>
                  <p className="body-elegant text-sm text-neutral-500">{m.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionHeading eyebrow="Our Journey" title="The Salar" highlight="story" subtitle="A journey of dedication, growth, and a relentless pursuit of quality." />
          <div className="mt-16 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-200 via-yellow-200 to-green-200 -translate-x-1/2" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div key={item.year} initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`flex flex-col md:flex-row items-center gap-6 ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
                  <div className="flex-1 md:max-w-[calc(50%-2.5rem)]">
                    <div className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-lg shadow-neutral-200/40 hover:shadow-xl hover:shadow-orange-100 transition-shadow duration-500">
                      <span className="eyebrow text-orange-600">{item.year}</span>
                      <h3 className="font-display text-2xl text-neutral-900 mt-3 mb-3">{item.title}</h3>
                      <p className="body-elegant text-sm text-neutral-600">{item.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-yellow-500 items-center justify-center text-white font-display font-bold shadow-xl z-10 shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-warm-soft">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionHeading eyebrow="Values" title="What we" highlight="stand for" subtitle="Core values that shape everything we do — from the farm to your glass." />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.Icon;
              return (
                <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -8 }}
                  className={`${v.bg} rounded-[2rem] p-8 border border-white shadow-lg shadow-neutral-200/40 hover:shadow-2xl transition-all duration-500 group`}>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${v.color} flex items-center justify-center text-white shadow-lg mb-6`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="font-display text-xl text-neutral-900 mb-3">{v.title}</h3>
                  <p className="body-elegant text-sm text-neutral-600">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facility Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionHeading eyebrow="Our Facility" title="World-class" highlight="production" subtitle="A look inside our state-of-the-art manufacturing facility in Islamabad." />
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-5 auto-rows-[220px]">
            {facilityImages.map((img, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9, rotate: i % 2 ? -2 : 2 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ scale: 1.03 }}
                className={`${img.span} ${img.shape} relative overflow-hidden shadow-xl shadow-neutral-200/60 group cursor-pointer`}>
                <Image src={img.src} alt={img.label} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-white text-xs font-bold bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full tracking-wider uppercase">{img.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
