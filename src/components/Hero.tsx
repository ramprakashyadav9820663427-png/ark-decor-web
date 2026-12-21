"use client";

import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Truck,
  Calculator,
  Sparkles,
} from "lucide-react";
import { CATEGORIES } from "@/data/products";

interface HeroProps {
  onSelectCategory: (cat: string) => void;
  onOpenCart: () => void;
}

export default function Hero({ onSelectCategory, onOpenCart }: HeroProps) {
  const handleQuickCat = (cat: string) => {
    onSelectCategory(cat);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Main Hero Banner */}
      <div className="teal-gradient text-white relative">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#d4af5a]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af5a]/15 border border-[#d4af5a]/40 text-[#d4af5a] text-[11px] font-bold uppercase tracking-widest mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Narayangadh&apos;s Interior &amp; Board Specialists
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight">
              Build Stunning Walls &amp; Ceilings With{" "}
              <span className="text-[#d4af5a] italic">Trusted</span> Materials
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 leading-relaxed max-w-xl">
              Wholesale &amp; retail showroom for Cement Boards, Waterproof
              Boards, Gypsum &amp; Tiles Ceilings, Carnis Butta, Wall Putty,
              P.O.P., and White Cement — order directly on WhatsApp in seconds.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="gold-gradient text-[#102127] font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 shadow-lg hover:brightness-105 transition active:scale-95 text-sm"
              >
                Shop All Materials
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenCart}
                className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center gap-2 shadow-lg transition active:scale-95 text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </button>
            </div>
          </div>

          {/* Trust Strip */}
          <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 text-white/90">
              <ShieldCheck className="w-5 h-5 text-[#d4af5a] shrink-0" />
              <span>Moisture &amp; Crack Resistant Stock</span>
            </div>
            <div className="flex items-center gap-2.5 text-white/90">
              <Truck className="w-5 h-5 text-[#d4af5a] shrink-0" />
              <span>Fast Site Delivery Across Chitwan</span>
            </div>
            <div className="flex items-center gap-2.5 text-white/90">
              <Calculator className="w-5 h-5 text-[#d4af5a] shrink-0" />
              <span>Free Room Material Estimator</span>
            </div>
          </div>
        </div>
      </div>

      {/* Daraz-style Quick Category Shortcuts Bar */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0 mr-1">
            Quick Jump:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleQuickCat(cat)}
              className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#f7f5f0] hover:bg-[#102127] hover:text-[#d4af5a] text-[#102127] border border-slate-200 text-xs font-semibold transition active:scale-95"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}