"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, Clock, ExternalLink } from "lucide-react";
import { PRODUCTS, SHOP_CONFIG } from "@/data/products";

export default function Footer() {
  return (
    <footer id="contact" className="teal-gradient text-white pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Col 1: Brand & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#d4af5a]">
                {SHOP_CONFIG.businessName}
              </h2>
              <p className="text-xs text-white/75 mt-1">
                Proprietor: <strong className="text-white">{SHOP_CONFIG.proprietor}</strong>
              </p>
            </div>

            <div className="space-y-2.5 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#d4af5a] shrink-0 mt-1" />
                <div>
                  <div>{SHOP_CONFIG.address}</div>
                  <div className="text-xs text-white/60 mt-0.5">
                    {SHOP_CONFIG.landmark}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#d4af5a] shrink-0" />
                <span>
                  Open Daily: <strong className="text-white">{SHOP_CONFIG.openingHours}</strong>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="flex flex-wrap gap-x-3">
                  {SHOP_CONFIG.displayPhones.map((phone, i) => (
                    <a
                      key={phone}
                      href={`https://wa.me/${
                        i === 0
                          ? SHOP_CONFIG.primaryWhatsApp
                          : SHOP_CONFIG.secondaryWhatsApp
                      }`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-300 hover:underline font-semibold"
                    >
                      +977 {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#d4af5a] shrink-0" />
                <a href={`tel:${SHOP_CONFIG.landline.replace("-", "")}`} className="hover:text-[#d4af5a]">
                  Landline: {SHOP_CONFIG.landline}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#d4af5a] shrink-0" />
                <a href={`mailto:${SHOP_CONFIG.email}`} className="hover:text-[#d4af5a] break-all">
                  {SHOP_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: All 8 Products */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#d4af5a] mb-3">
              Products
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link href={`/products/${p.id}`} className="hover:text-[#d4af5a] transition">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company & Policies */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#d4af5a] mb-3">
              Information
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/" className="hover:text-[#d4af5a]">Home</Link></li>
              <li><a href="#products" className="hover:text-[#d4af5a]">All Products</a></li>
              <li><a href="#estimator" className="hover:text-[#d4af5a]">Material Calculator</a></li>
              <li><Link href="/privacy-policy" className="hover:text-[#d4af5a]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#d4af5a]">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Col 4: Live Google Map */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#d4af5a]">
                Find Us on Map
              </h3>
              <a
                href={SHOP_CONFIG.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-emerald-300 hover:underline font-semibold"
              >
                Open Maps <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-white/5 h-52 shadow-lg">
              <iframe
                title="ARK Decor Center Location Map"
                src={SHOP_CONFIG.mapsEmbed}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0b181d]/80">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-[11px] text-white/60">
          © 2026 {SHOP_CONFIG.businessName} · Prop. {SHOP_CONFIG.proprietor} · {SHOP_CONFIG.address}
        </div>
      </div>
    </footer>
  );
}