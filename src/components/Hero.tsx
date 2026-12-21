"use client";

import Image from "next/image";
import { MessageCircle, ArrowDown, Clock, ShieldCheck, Truck } from "lucide-react";
import type { Lang } from "./Navbar";

interface HeroProps {
  lang: Lang;
}

const WHATSAPP_NUMBER = "9779820663427";

export default function Hero({ lang }: HeroProps) {
  const isNe = lang === "ne";

  return (
    <section
      id="home"
      className="relative bg-[#0E161A] text-white overflow-hidden border-b border-[#D4AF37]/25"
    >
      {/* Background luxury glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.10),transparent_45%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 py-10 sm:py-14 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#19262C] border border-[#D4AF37]/40 text-[#F3D98B] text-[11px] sm:text-xs font-semibold tracking-wide">
            <Clock className="w-3.5 h-3.5" />
            {isNe
              ? "नारायणगढ, चितवन • खुल्ने समय: ८:०० AM – ७:०० PM"
              : "Narayangadh, Chitwan • Open Daily: 8:00 AM – 7:00 PM"}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            {isNe ? (
              <>
                घर र अफिसको लागि{" "}
                <span className="text-[#E8C96B]">प्रीमियम सिलिङ</span> र वाल मटेरियल
              </>
            ) : (
              <>
                Build Stunning Walls &amp; Ceilings With{" "}
                <span className="text-[#E8C96B]">Trusted Materials</span>
              </>
            )}
          </h1>

          <p className="text-sm sm:text-base text-stone-300 max-w-xl leading-relaxed">
            {isNe
              ? "सिमेन्ट बोर्ड, वाटरप्रुफ बोर्ड, टाइल्स बोर्ड, जिप्सम बोर्ड, कार्निस बुट्टा, वाल पुट्टी, P.O.P. र ह्वाइट सिमेन्ट — सिधै WhatsApp बाट थोक तथा खुद्रा अर्डर गर्नुहोस्।"
              : "Wholesale & retail showroom in Chitwan for Cement Board, Waterproof Board, Tiles Board, Gypsum Board, Carnis Butta, Wall Putty, P.O.P., and White Cement — order directly on WhatsApp."}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-gradient-to-r from-[#C9A227] to-[#E6C45C] hover:from-[#D4AF37] hover:to-[#F0D378] text-[#10181C] font-bold text-sm shadow-lg transition"
            >
              {isNe ? "सबै प्रोडक्ट हेर्नुहोस्" : "Explore All Products"}
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hello ARK Decor Center, I want today's rates for boards and ceiling materials."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg transition"
            >
              <MessageCircle className="w-4 h-4" />
              {isNe ? "WhatsApp अर्डर" : "Order on WhatsApp"}
            </a>
          </div>

          {/* Trust Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs text-stone-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{isNe ? "क्वालिटी ग्यारेन्टी" : "Genuine Stock"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{isNe ? "चितवन डेलिभरी" : "Chitwan Delivery"}</span>
            </div>
            <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{isNe ? "छिटो WhatsApp रिप्लाइ" : "Direct Rate Quote"}</span>
            </div>
          </div>
        </div>

        {/* Right Shop Showcase Banner */}
        <div className="lg:col-span-6">
          <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl bg-[#162126] aspect-[16/10]">
            <Image
              src="/images/ark-banner.jpg"
              alt="ARK Decor Center Showroom Banner"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={85}
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}