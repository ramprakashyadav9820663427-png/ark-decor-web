"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Send } from "lucide-react";
import { SHOP_CONFIG } from "@/data/products";

export default function Footer() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Namaste ${SHOP_CONFIG.businessName}!`,
      "Custom Quote Request:",
      `• Name: ${name.trim()}`,
      `• Location: ${location.trim()}`,
      `• Materials Needed: ${notes.trim()}`,
    ].join("\n");

    window.open(
      `https://wa.me/${SHOP_CONFIG.primaryWhatsApp}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <footer id="contact" className="teal-gradient text-white pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af5a] mb-1.5">
                Visit Our Showroom
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">
                {SHOP_CONFIG.businessName}
              </h2>
              <p className="text-white/75 mt-1 text-sm">
                Proprietor:{" "}
                <span className="text-[#d4af5a] font-semibold">
                  {SHOP_CONFIG.proprietor}
                </span>
              </p>
            </div>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#d4af5a] shrink-0 mt-0.5" />
                <span className="text-white/85">{SHOP_CONFIG.address}</span>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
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
                      className="text-emerald-300 hover:text-emerald-200 font-semibold underline underline-offset-4"
                    >
                      +977 {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#d4af5a] shrink-0" />
                <a
                  href={`tel:${SHOP_CONFIG.landline.replace("-", "")}`}
                  className="text-white/85 hover:text-[#d4af5a]"
                >
                  Landline: {SHOP_CONFIG.landline}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#d4af5a] shrink-0" />
                <a
                  href={`mailto:${SHOP_CONFIG.email}`}
                  className="text-white/85 hover:text-[#d4af5a] break-all"
                >
                  {SHOP_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white text-[#102127] rounded-3xl p-5 sm:p-8 shadow-2xl">
            <h3 className="font-serif text-xl sm:text-2xl font-bold">
              Request Wholesale / Retail Quote
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-5">
              Send your requirement directly to our WhatsApp.
            </p>
            <form onSubmit={handleInquiry} className="space-y-3.5">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-sm outline-none focus:border-[#1b3a44]"
                />
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Delivery Area (Chitwan) *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-sm outline-none focus:border-[#1b3a44]"
                />
              </div>
              <textarea
                rows={3}
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. 20 Gypsum Boards, 5 Wall Putty bags, Carnis Butta designs..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-sm outline-none focus:border-[#1b3a44] resize-none"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md transition active:scale-[0.99]"
              >
                <Send className="w-4 h-4" />
                Send Quote Request on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0b181d]/80">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/65">
          <div>
            © 2026 {SHOP_CONFIG.businessName} · {SHOP_CONFIG.address}
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
              className="hover:text-[#d4af5a] transition underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#d4af5a] transition underline underline-offset-2"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}