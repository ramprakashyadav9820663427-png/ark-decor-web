"use client";

import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_NUMBER = "9779804244395";
const CALL_NUMBER = "+9779804244395";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      {/* Floating Call Button */}
      <a
        href={`tel:${CALL_NUMBER}`}
        aria-label="Call ARK Decor Center"
        className="w-12 h-12 rounded-full bg-[#111A1E] hover:bg-[#1E2E35] border border-[#D4AF37]/70 text-[#F3D98B] shadow-xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "Hello ARK Decor Center, I would like to inquire about materials and today's rates."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="h-12 px-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl flex items-center gap-2 font-semibold text-sm transition-transform hover:scale-105 active:scale-95"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}