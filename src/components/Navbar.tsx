"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  MoreVertical,
  X,
  Home,
  LayoutGrid,
  Calculator,
  Info,
  Phone,
  ShieldCheck,
  FileText,
  Flag,
  Clock,
  MapPin,
  MessageCircle,
  Globe,
  ExternalLink,
} from "lucide-react";

export type Lang = "en" | "ne";

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const WHATSAPP_NUMBER = "9779804244395";

export default function Navbar({
  lang,
  onToggleLang,
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportType, setReportType] = useState("Wrong Price / Info");
  const [reportText, setReportText] = useState("");

  const isNe = lang === "ne";

  const handleSendReport = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Website Issue Report — ARK Decor Center\n\nType: ${reportType}\nDetails: ${
        reportText.trim() || "No extra details provided."
      }\n\nSent from: https://www.arkdecorcenter.shop`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener,noreferrer");
    setReportText("");
    setReportOpen(false);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Top Info Strip */}
      <div className="bg-[#0B1215] border-b border-[#D4AF37]/20 text-[11px] sm:text-xs text-stone-300">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <div className="flex items-center gap-3 flex-wrap min-w-0">
            <span className="inline-flex items-center gap-1.5 text-stone-200 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              {isNe
                ? "संगम रोड, बेलचोक, नारायणगढ, चितवन"
                : "Sangam Road, Belchowk, Narayangadh, Chitwan"}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#E8C96B]">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              {isNe ? "खुल्ने समय: बिहान ८:०० – बेलुका ७:००" : "Open Daily: 8:00 AM – 7:00 PM"}
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden sm:inline text-stone-400">
              {isNe ? "प्रो.: अशोक जैसवाल" : "Prop.: Ashok Jaiswal"}
            </span>
            <a
              href="tel:+9779804244395"
              className="inline-flex items-center gap-1 text-[#E8C96B] hover:text-white transition font-medium"
            >
              <Phone className="w-3 h-3 shrink-0" />
              +977 9804244395
            </a>
            <a
              href="tel:+9779855040444"
              className="hidden sm:inline-flex items-center gap-1 text-stone-300 hover:text-[#E8C96B] transition"
            >
              / 9855040444
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-[#111A1E]/95 backdrop-blur-md border-b border-[#D4AF37]/25 shadow-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3 w-full">
          {/* Shop Photo + Brand */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0 shrink group">
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl overflow-hidden border border-[#D4AF37]/60 shadow-md bg-[#0B1215] shrink-0">
              <Image
                src="/images/ark-banner.jpg"
                alt="ARK Decor Center"
                fill
                sizes="44px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div className="leading-tight min-w-0">
              <div className="text-[13px] sm:text-base font-bold tracking-wide text-[#F3D98B] truncate">
                ARK DECOR
              </div>
              <div className="text-[9px] sm:text-[11px] uppercase tracking-wider sm:tracking-[0.2em] text-stone-300 truncate">
                <span className="sm:hidden">{isNe ? "चितवन" : "Center"}</span>
                <span className="hidden sm:inline">
                  {isNe ? "सेन्टर • चितवन" : "Center • Chitwan"}
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={
                  isNe
                    ? "बोर्ड, पुट्टी, पी.ओ.पी., सिमेन्ट खोज्नुहोस्..."
                    : "Search gypsum board, putty, P.O.P., cement..."
                }
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#1B282E] border border-[#D4AF37]/25 text-sm text-white placeholder-stone-400 focus:outline-none focus:border-[#D4AF37] transition"
              />
            </div>
          </div>

          {/* Right Controls: Language + Order + 3-Dot Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Toggle Language"
              className="inline-flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 rounded-full border border-[#D4AF37]/40 bg-[#1B282E] hover:bg-[#24353D] text-[#F3D98B] text-[11px] sm:text-xs font-semibold transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{isNe ? "EN" : "ने"}</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open order list"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-[#C9A227] to-[#E6C45C] hover:from-[#D4AF37] hover:to-[#F0D378] text-[#10181C] text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline">{isNe ? "अर्डर" : "Order"}</span>
              <span className="inline-flex items-center justify-center min-w-[18px] sm:min-w-[20px] h-[18px] sm:h-5 px-1 rounded-full bg-[#10181C] text-[#F3D98B] text-[10px] sm:text-[11px] font-bold">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#D4AF37]/35 bg-[#1B282E] hover:bg-[#24353D] text-[#F3D98B] transition cursor-pointer shrink-0"
            >
              <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden px-3 sm:px-4 pb-2.5">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                isNe ? "सामान खोज्नुहोस्..." : "Search boards, putty, P.O.P., cement..."
              }
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#1B282E] border border-[#D4AF37]/25 text-sm text-white placeholder-stone-400 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>
      </header>

      {/* Slide-Over 3-Dot Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative w-[88vw] max-w-xs sm:max-w-sm bg-[#0F171B] border-l border-[#D4AF37]/30 text-stone-100 h-full flex flex-col shadow-2xl overflow-y-auto">
            {/* Uncropped Full Shop Banner */}
            <div className="relative bg-[#0B1215] border-b border-[#D4AF37]/30 shrink-0">
              <div className="relative w-full aspect-[16/10] bg-[#0B1215]">
                <Image
                  src="/images/ark-banner.jpg"
                  alt="ARK Decor Center Banner"
                  fill
                  sizes="380px"
                  className="object-contain p-1"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/75 border border-[#D4AF37]/50 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="px-4 py-2.5 bg-[#0B1215] border-t border-white/10">
                <p className="text-sm font-bold text-[#F3D98B]">ARK Decor Center</p>
                <p className="text-[11px] text-stone-300 flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-3 h-3 text-[#D4AF37] shrink-0" />
                  {isNe ? "बिहान ८:०० – बेलुका ७:०० (दैनिक)" : "Open Daily: 8:00 AM – 7:00 PM"}
                </p>
              </div>
            </div>

            {/* Menu Items */}
            <nav className="p-4 space-y-1.5 flex-1">
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                {isNe ? "मेन्यू" : "Navigation"}
              </p>

              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1A272D] transition text-sm font-medium"
              >
                <Home className="w-4 h-4 text-[#D4AF37]" />
                {isNe ? "होम" : "Home"}
              </Link>

              <a
                href="/#products"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1A272D] transition text-sm font-medium"
              >
                <LayoutGrid className="w-4 h-4 text-[#D4AF37]" />
                {isNe ? "सबै प्रोडक्टहरू" : "All Products"}
              </a>

              <a
                href="/#calculator"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1A272D] transition text-sm font-medium"
              >
                <Calculator className="w-4 h-4 text-[#D4AF37]" />
                {isNe ? "मटेरियल क्यालकुलेटर" : "Material Calculator"}
              </a>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCart();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#1A272D] transition text-sm font-medium cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  {isNe ? "मेरो अर्डर लिस्ट" : "Order List"}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#D4AF37] text-[#10181C] text-xs font-bold">
                  {cartCount}
                </span>
              </button>

              <a
                href="/#about"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1A272D] transition text-sm font-medium"
              >
                <Info className="w-4 h-4 text-[#D4AF37]" />
                {isNe ? "हाम्रो बारेमा (About Us)" : "About Us"}
              </a>

              <a
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1A272D] transition text-sm font-medium"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                {isNe ? "सम्पर्क र नक्सा (Contact)" : "Contact & Map"}
              </a>

              <div className="my-3 border-t border-white/10" />

              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                {isNe ? "नीति र सहायता" : "Policies & Support"}
              </p>

              <Link
                href="/privacy-policy"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#1A272D] transition text-sm font-medium"
              >
                <span className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  {isNe ? "प्राइभेसी पोलिसी" : "Privacy Policy"}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-stone-500" />
              </Link>

              <Link
                href="/terms"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#1A272D] transition text-sm font-medium"
              >
                <span className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-sky-400" />
                  {isNe ? "टर्म्स एन्ड कन्डिसन" : "Terms & Conditions"}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-stone-500" />
              </Link>

              <button
                type="button"
                onClick={() => setReportOpen(true)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-950/50 text-red-300 transition text-sm font-medium cursor-pointer"
              >
                <Flag className="w-4 h-4 text-red-400" />
                {isNe ? "समस्या रिपोर्ट गर्नुहोस्" : "Report an Issue"}
              </button>
            </nav>

            {/* Drawer Footer Contact Card */}
            <div className="p-4 border-t border-[#D4AF37]/20 bg-[#0B1215] space-y-2.5">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello ARK Decor Center, I would like to inquire about materials."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition"
              >
                <MessageCircle className="w-4 h-4" />
                {isNe ? "WhatsApp मा कुरा गर्नुहोस्" : "Chat on WhatsApp"}
              </a>
              <div className="text-[11px] text-stone-400 text-center space-y-0.5">
                <p>WhatsApp: +977 9804244395</p>
                <p>+977 9855040444 • 056-596904</p>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Report an Issue Modal */}
      {reportOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-[#111A1E] border border-[#D4AF37]/40 p-6 text-stone-100 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#F3D98B] flex items-center gap-2">
                <Flag className="w-4 h-4 text-red-400" />
                {isNe ? "समस्या रिपोर्ट गर्नुहोस्" : "Report an Issue"}
              </h3>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSendReport} className="space-y-4">
              <div>
                <label className="block text-xs text-stone-300 mb-1.5">
                  {isNe ? "समस्याको प्रकार" : "Issue Type"}
                </label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full rounded-xl bg-[#1B282E] border border-[#D4AF37]/30 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Wrong Price / Info">Wrong Price / Info</option>
                  <option value="Product Out of Stock">Product Out of Stock</option>
                  <option value="Website Bug / Broken Link">Website Bug / Broken Link</option>
                  <option value="Other Complaint / Suggestion">Other Complaint / Suggestion</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-stone-300 mb-1.5">
                  {isNe ? "विवरण लेख्नुहोस्" : "Describe the issue"}
                </label>
                <textarea
                  rows={3}
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder={isNe ? "यहाँ छोटकरीमा लेख्नुहोस्..." : "Tell us what happened..."}
                  className="w-full rounded-xl bg-[#1B282E] border border-[#D4AF37]/30 px-3 py-2 text-sm text-white placeholder-stone-400 focus:outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#E6C45C] text-[#10181C] font-bold text-sm hover:opacity-95 transition cursor-pointer"
              >
                {isNe ? "WhatsApp मा रिपोर्ट पठाउनुहोस्" : "Send Report on WhatsApp"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}