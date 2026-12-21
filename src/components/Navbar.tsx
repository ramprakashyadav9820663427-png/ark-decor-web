"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Search,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { SHOP_CONFIG } from "@/data/products";

interface NavbarProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
}

export default function Navbar({
  cartCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 shadow-lg">
      <div className="bg-[#0b181d] text-white/80 text-[11px] sm:text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#d4af5a] shrink-0" />
              <span className="truncate">{SHOP_CONFIG.address}</span>
            </span>
            <a
              href={`tel:${SHOP_CONFIG.landline.replace("-", "")}`}
              className="hidden md:inline-flex items-center gap-1 hover:text-[#d4af5a] transition shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#d4af5a]" />
              {SHOP_CONFIG.landline}
            </a>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-[#d4af5a] font-medium">
              Prop. {SHOP_CONFIG.proprietor}
            </span>
            <a
              href={`https://wa.me/${SHOP_CONFIG.primaryWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {SHOP_CONFIG.displayPhones[0]}
            </a>
          </div>
        </div>
      </div>

      <div className="bg-[#102127]/95 backdrop-blur-md border-b border-[#d4af5a]/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <a href="#home" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#d4af5a]/60 bg-[#1b3a44] flex items-center justify-center group-hover:scale-105 transition">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#d4af5a]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 21h18" />
                <path d="M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-6h6v6" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-serif font-bold text-base sm:text-lg text-[#d4af5a] tracking-wide">
                ARK Decor
              </div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-white/60">
                Center · Chitwan
              </div>
            </div>
          </a>

          <div className="hidden md:flex flex-1 max-w-xl mx-4 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search gypsum board, waterproof board, putty, P.O.P..."
              className="w-full pl-4 pr-12 py-2.5 rounded-full bg-white text-[#102127] placeholder:text-slate-400 text-sm outline-none focus:ring-2 focus:ring-[#d4af5a] transition shadow-inner"
            />
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              aria-label="Search products"
              className="absolute right-1 top-1 bottom-1 px-3.5 rounded-full bg-[#d4af5a] hover:bg-[#e2c170] text-[#102127] flex items-center justify-center transition"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold transition active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-[#d4af5a]" />
              <span className="hidden sm:inline">Order List</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#d4af5a] text-[#102127] text-[11px] font-extrabold">
                {cartCount}
              </span>
            </button>

            <a
              href={`https://wa.me/${SHOP_CONFIG.primaryWhatsApp}?text=${encodeURIComponent(
                `Namaste ${SHOP_CONFIG.businessName}! I would like to inquire about your materials.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow transition active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="md:hidden px-3 pb-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search boards, putty, cornice butta..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white text-[#102127] text-sm outline-none focus:ring-2 focus:ring-[#d4af5a]"
            />
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden bg-[#0b181d] border-t border-white/10 px-4 py-3 space-y-2 text-sm text-white/90">
            <a href="#products" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-[#d4af5a]">
              All Products
            </a>
            <a href="#estimator" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-[#d4af5a]">
              Material Calculator
            </a>
            <a href="#why-us" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-[#d4af5a]">
              Why ARK Decor
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-[#d4af5a]">
              Showroom &amp; Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}