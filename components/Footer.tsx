"use client";

import Link from "next/link";
import Image from "next/image";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
  WhatsappIcon,
} from "./Icons";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

const products = [
  "Mango Fruit Drink",
  "Peach Fruit Drink",
  "Lychee Fruit Drink",
  "Anaar Fruit Drink",
  "Salar Bottled Water",
];

const socials = [
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "Instagram", href: "#", Icon: InstagramIcon },
  { label: "Twitter", href: "#", Icon: TwitterIcon },
  { label: "WhatsApp", href: "https://wa.me/923334290029", Icon: WhatsappIcon },
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-white to-orange-50/40 border-t border-neutral-200">
      {/* Top accent gradient */}
      <div className="h-1 bg-gradient-to-r from-orange-500 via-yellow-400 to-green-600" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 group mb-6">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden shadow-lg shadow-orange-200/50">
                <Image src="/logo.png.jpg" alt="Salar" fill className="object-cover" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold text-neutral-900">
                  Salar
                </span>
                <span className="eyebrow text-orange-600 mt-1 text-[8px]">
                  Freshness in Every Sip
                </span>
              </div>
            </Link>

            <p className="body-elegant text-sm text-neutral-600 max-w-sm mb-8">
              A premium beverage label by Mohsin Food & Beverages — dedicated
              to providing the purest refreshment, crafted with natural
              ingredients in Islamabad, Pakistan.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((s) => {
                const Icon = s.Icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-11 h-11 rounded-full bg-white border border-neutral-200 hover:border-orange-400 hover:bg-orange-500 hover:text-white text-neutral-600 flex items-center justify-center transition-all duration-500 shadow-sm hover:shadow-lg hover:scale-110"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-orange-600 mb-5">Navigate</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-600 hover:text-orange-600 flex items-center gap-2 group transition-colors duration-300"
                  >
                    <span className="w-3 h-px bg-orange-500/60 group-hover:w-5 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-orange-600 mb-5">Range</h3>
            <ul className="space-y-3">
              {products.map((p) => (
                <li key={p}>
                  <Link
                    href="/products"
                    className="text-sm text-neutral-600 hover:text-orange-600 flex items-center gap-2 group transition-colors duration-300"
                  >
                    <span className="w-3 h-px bg-orange-500/60 group-hover:w-5 transition-all duration-300" />
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-orange-600 mb-5">Get in Touch</h3>
            <ul className="space-y-5">
              <li>
                <a
                  href="tel:03334290029"
                  className="flex items-start gap-3 text-sm text-neutral-600 hover:text-orange-600 transition-colors group"
                >
                  <PhoneIcon size={16} className="text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="eyebrow text-neutral-400 mb-0.5 text-[9px]">Phone</div>
                    <span>0333-4290029</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:mohsinfoodbeverage29@gmail.com"
                  className="flex items-start gap-3 text-sm text-neutral-600 hover:text-orange-600 transition-colors break-all"
                >
                  <MailIcon size={16} className="text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="eyebrow text-neutral-400 mb-0.5 text-[9px]">Email</div>
                    <span className="text-xs">mohsinfoodbeverage29@gmail.com</span>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-neutral-600">
                <MapPinIcon size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <div className="eyebrow text-neutral-400 mb-0.5 text-[9px]">Address</div>
                  <span className="text-xs leading-relaxed block">
                    Bangial Road, CPEC M-14
                    <br />
                    Kanyal Interchange, Islamabad
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} Salar — Mohsin Food & Beverages. All Rights Reserved.
          </p>
          <p className="text-xs text-neutral-500">
            Crafted with care in Islamabad, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
