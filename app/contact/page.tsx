"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import {
  PhoneIcon, MailIcon, MapPinIcon, ClockIcon, WhatsappIcon,
  PlusIcon, MinusIcon, ArrowUpRightIcon,
} from "@/components/Icons";

const contactInfo = [
  { Icon: PhoneIcon, title: "Phone", value: "0333-4290029", href: "tel:03334290029", color: "from-green-400 to-emerald-500", bg: "bg-green-50" },
  { Icon: MailIcon, title: "Email", value: "mohsinfoodbeverage29@gmail.com", href: "mailto:mohsinfoodbeverage29@gmail.com", color: "from-orange-400 to-amber-500", bg: "bg-orange-50" },
  { Icon: MapPinIcon, title: "Visit Us", value: "Bangial Road, CPEC M-14, Kanyal Interchange, Islamabad", href: "https://maps.google.com/?q=Kanyal+Interchange+Islamabad", color: "from-blue-400 to-indigo-500", bg: "bg-blue-50" },
];

const businessHours = [
  { day: "Monday – Friday", hours: "9:00 AM – 6:00 PM", open: true },
  { day: "Saturday", hours: "10:00 AM – 4:00 PM", open: true },
  { day: "Sunday", hours: "Closed", open: false },
];

const faqs = [
  { q: "What sizes are available for Salar products?", a: "Our products come in: 250ml, 500ml, 1000ml, 2L and 5L (varies by product). Salar Bottled Water is available in 500ml and 1500ml." },
  { q: "Do you offer bulk / wholesale orders?", a: "Yes! We welcome bulk orders for retailers, restaurants, events, and businesses. Contact us at 0333-4290029 or email for wholesale pricing." },
  { q: "Are Salar products made with artificial flavors?", a: "No. We use only natural fruit ingredients and never compromise on quality. Our products are free from artificial flavors." },
  { q: "Where can I buy Salar Juice products?", a: "Salar Juice products are available at select retail stores across Islamabad and surrounding areas. Contact us to find the nearest retailer." },
  { q: "How can I become a distributor?", a: "We are always looking for trusted distributors. Please call 0333-4290029 or email mohsinfoodbeverage29@gmail.com with your details." },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-hero-pastel">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-orange-200/40 blob-1 blur-3xl animate-blob" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-emerald-200/40 blob-2 blur-3xl animate-blob" />

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-px bg-orange-500" />
            <span className="eyebrow text-orange-600">Get in Touch</span>
            <div className="w-10 h-px bg-orange-500" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="heading-xl text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-neutral-900">
            <span className="text-brand-orange">Contact</span> <span className="text-brand-green italic">us.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="body-elegant text-lg text-neutral-600 mt-8 max-w-xl mx-auto">
            Have a question, bulk order inquiry, or partnership proposal? We&apos;d love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((info, i) => {
              const Icon = info.Icon;
              return (
                <motion.a key={info.title} href={info.href} target={info.title === "Visit Us" ? "_blank" : undefined} rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -8 }}
                  className={`${info.bg} rounded-[2rem] p-8 border border-white shadow-lg shadow-neutral-200/40 hover:shadow-2xl transition-all duration-500 group flex flex-col items-center text-center`}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center text-white shadow-lg mb-5 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={24} />
                  </div>
                  <div className="text-[10px] tracking-wider uppercase font-bold text-orange-600 mb-3">{info.title}</div>
                  <p className="body-elegant text-neutral-700 text-sm">{info.value}</p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="py-24 bg-cream">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="lg:col-span-3 bg-white rounded-[2rem] border border-neutral-100 p-10 shadow-xl shadow-neutral-200/40">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-px bg-orange-500" />
                <span className="eyebrow text-orange-600">Send a Message</span>
              </div>
              <h2 className="heading-md text-3xl md:text-4xl text-neutral-900 mb-3">Let&apos;s start a <span className="gradient-text-tropical italic">conversation</span></h2>
              <p className="body-elegant text-neutral-500 text-sm mb-8">We respond within 24 hours.</p>

              <AnimatePresence>
                {submitted && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-2xl bg-green-50 border border-green-200 text-green-700 text-sm flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-sm">✓</div>
                    Thank you. Your message has been received — we&apos;ll be in touch shortly.
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs tracking-wider uppercase font-bold text-neutral-500 mb-2">Full Name *</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-sm text-neutral-900" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase font-bold text-neutral-500 mb-2">Email *</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-sm text-neutral-900" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs tracking-wider uppercase font-bold text-neutral-500 mb-2">Phone</label>
                    <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-sm text-neutral-900" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase font-bold text-neutral-500 mb-2">Subject *</label>
                    <select required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:border-orange-400 outline-none text-sm text-neutral-900">
                      <option value="">Select subject</option>
                      <option>General Inquiry</option>
                      <option>Bulk Order</option>
                      <option>Distributorship</option>
                      <option>Product Information</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs tracking-wider uppercase font-bold text-neutral-500 mb-2">Message *</label>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none resize-none text-sm text-neutral-900" />
                </div>
                <button type="submit"
                  className="group inline-flex items-center justify-between gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold text-sm shadow-xl shadow-orange-500/30 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-500 w-full sm:w-auto">
                  Send Message
                  <ArrowUpRightIcon size={16} className="group-hover:rotate-45 transition-transform duration-500" />
                </button>
              </form>
            </motion.div>

            {/* Sidebar */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:col-span-2 space-y-6">
              {/* Map */}
              <div className="relative aspect-square bg-white rounded-[2rem] border border-neutral-100 overflow-hidden shadow-xl shadow-neutral-200/40">
                <Image src="/1899f1e0-b4c4-45b9-a9a0-572ae5c0541d.jpg" alt="Map" fill className="object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="bg-white rounded-2xl p-5 shadow-2xl">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white shrink-0">
                        <MapPinIcon size={18} />
                      </div>
                      <div className="flex-1">
                        <div className="font-display text-base text-neutral-900">Find Us</div>
                        <p className="text-xs text-neutral-500 mb-2">Kanyal Interchange, Islamabad</p>
                        <a href="https://maps.google.com/?q=Kanyal+Interchange+Islamabad" target="_blank" rel="noopener noreferrer"
                          className="text-xs font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1">
                          Open in Maps <ArrowUpRightIcon size={10} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white rounded-[2rem] border border-neutral-100 p-8 shadow-lg shadow-neutral-200/40">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white">
                    <ClockIcon size={18} />
                  </div>
                  <div className="eyebrow text-orange-600">Business Hours</div>
                </div>
                <div className="space-y-3">
                  {businessHours.map((bh) => (
                    <div key={bh.day} className="flex items-center justify-between text-sm border-b border-neutral-100 pb-3 last:border-0 last:pb-0">
                      <span className="text-neutral-700">{bh.day}</span>
                      <span className={`font-bold text-xs px-3 py-1 rounded-full ${bh.open ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{bh.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp */}
              <a href="https://wa.me/923334290029" target="_blank" rel="noopener noreferrer"
                className="block bg-gradient-to-br from-green-500 to-emerald-600 rounded-[2rem] p-8 hover:from-green-600 hover:to-emerald-700 transition-all duration-500 group shadow-xl shadow-green-200/50 hover:shadow-2xl hover:-translate-y-1">
                <WhatsappIcon size={32} className="text-white mb-4" />
                <div className="font-display text-xl text-white mb-2">Quick Chat</div>
                <p className="body-elegant text-white/90 text-sm mb-4">Message us directly on WhatsApp for immediate response.</p>
                <span className="eyebrow text-white flex items-center gap-2">
                  Start Chat <ArrowUpRightIcon size={14} className="group-hover:rotate-45 transition-transform duration-500" />
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <SectionHeading eyebrow="FAQ" title="Frequently asked" highlight="questions" subtitle="Answers to the most common questions about our products and services." />
          <div className="mt-16 space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                className="bg-warm-soft rounded-2xl border border-neutral-100 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left hover:bg-orange-50/50 transition-colors duration-300">
                  <span className="font-display text-base text-neutral-900 pr-4">{faq.q}</span>
                  <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-orange-500 shadow-sm shrink-0">
                    {openFaq === i ? <MinusIcon size={18} /> : <PlusIcon size={18} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                      <div className="px-6 pb-6 body-elegant text-neutral-600 text-sm border-t border-neutral-100 pt-4">{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
