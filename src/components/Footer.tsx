"use client";

import Link from "next/link";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
} from "lucide-react";

const WHATSAPP_URL = `https://wa.me/9779804244395?text=${encodeURIComponent(
  "Hello ARK Decor Center, I would like to inquire about materials and today's rates."
)}`;

const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=Sangam+Road+Belchowk+Narayangadh+Chitwan+Nepal";

const MAPS_EMBED =
  "https://maps.google.com/maps?q=Sangam%20Road%20Belchowk%20Narayangadh%20Chitwan%20Nepal&t=&z=16&ie=UTF8&iwloc=&output=embed";

const PRODUCT_LINKS = [
  { href: "/products/cement-board", label: "Cement Board" },
  { href: "/products/waterproof-board", label: "Waterproof Board" },
  { href: "/products/tiles-board", label: "Tiles Board" },
  { href: "/products/gypsum-board", label: "Gypsum Board" },
  { href: "/products/cornice-butta", label: "Cornice Butta" },
  { href: "/products/wall-putty", label: "Wall Putty" },
  { href: "/products/pop", label: "P.O.P. (Plaster of Paris)" },
  { href: "/products/white-cement", label: "White Cement" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1215] text-stone-200 border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
        {/* Column 1: Brand & Contact */}
        <div className="lg:col-span-4 space-y-3.5">
          <div>
            <h3 className="text-xl font-bold tracking-wide text-[#F3D98B]">
              ARK Decor Center
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">
              Proprietor: <span className="text-stone-200 font-medium">Ashok Jaiswal</span>
            </p>
          </div>

          <div className="space-y-2.5 text-sm text-stone-300">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <p className="leading-snug">
                Sangam Road, Belchowk, Narayangadh, Chitwan, Nepal
                <span className="block text-xs text-stone-400 mt-0.5">
                  Between Sahid Chowk &amp; Belchowk, opposite Hamro Bakery / Masjid Galli
                </span>
              </p>
            </div>

            <div className="flex items-center gap-2.5 text-[#E8C96B] font-medium">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Open Daily: 8:00 AM – 7:00 PM</span>
            </div>

            <div className="flex items-start gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="flex flex-wrap gap-x-2 gap-y-1">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-medium transition"
                >
                  +977 9804244395
                </a>
                <span className="text-stone-500">•</span>
                <a
                  href="tel:+9779855040444"
                  className="text-stone-200 hover:text-[#F3D98B] font-medium transition"
                >
                  +977 9855040444
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a
                href="tel:056596904"
                className="text-stone-200 hover:text-[#F3D98B] transition"
              >
                Landline: 056-596904
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a
                href="mailto:arkdecorcenter395@gmail.com"
                className="text-stone-200 hover:text-[#F3D98B] transition break-all"
              >
                arkdecorcenter395@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Column 2: Products */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37] mb-3.5">
            Products
          </h4>
          <ul className="space-y-2 text-sm">
            {PRODUCT_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-stone-300 hover:text-[#F3D98B] transition"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Information */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37] mb-3.5">
            Information
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="text-stone-300 hover:text-[#F3D98B] transition">
                Home
              </Link>
            </li>
            <li>
              <a href="/#products" className="text-stone-300 hover:text-[#F3D98B] transition">
                All Products
              </a>
            </li>
            <li>
              <Link
                href="/#calculator"
                className="text-stone-300 hover:text-[#F3D98B] transition"
              >
                Material Calculator
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="text-stone-300 hover:text-[#F3D98B] transition"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="text-stone-300 hover:text-[#F3D98B] transition"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Live Map */}
        <div className="lg:col-span-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Find Us on Map
            </h4>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 font-medium transition"
            >
              Open Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="w-full h-48 rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-[#152026] shadow-lg">
            <iframe
              title="ARK Decor Center Location Map"
              src={MAPS_EMBED}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#070C0E]">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-xs text-stone-400">
          © 2026 ARK Decor Center • Prop. Ashok Jaiswal • Sangam Road, Belchowk, Narayangadh, Chitwan, Nepal
        </div>
      </div>
    </footer>
  );
}