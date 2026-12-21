"use client";

import { useState } from "react";
import { Calculator, PlusCircle, MessageCircle } from "lucide-react";
import { SHOP_CONFIG } from "@/data/products";

interface MaterialCalculatorProps {
  onAddEstimate: (gypsumSheets: number, puttyBags: number) => void;
}

export default function MaterialCalculator({
  onAddEstimate,
}: MaterialCalculatorProps) {
  const [length, setLength] = useState(14);
  const [width, setWidth] = useState(12);
  const [mode, setMode] = useState<"ceiling" | "both">("ceiling");

  const safeLen = Math.max(1, Number(length) || 0);
  const safeWid = Math.max(1, Number(width) || 0);
  const floorArea = safeLen * safeWid;
  const totalArea =
    mode === "both" ? Math.round(floorArea + 2 * (safeLen + safeWid) * 9) : Math.round(floorArea);
  const gypsumSheets = Math.max(1, Math.ceil((totalArea * 1.1) / 32));
  const puttyBags = Math.max(1, Math.ceil(totalArea / 16 / 20));

  const handleAskQuote = () => {
    const label = mode === "both" ? "False Ceiling + Wall" : "False Ceiling";
    const msg = [
      `Namaste ${SHOP_CONFIG.businessName}!`,
      `Room Size: ${safeLen}×${safeWid} ft (${label})`,
      `Approx Area: ${totalArea} sq.ft.`,
      "Estimated Requirements:",
      `• Gypsum Boards (4×8 ft): ${gypsumSheets} Sheets`,
      `• Wall Putty (20 kg): ${puttyBags} Bags`,
      "Please share your best quotation.",
    ].join("\n");

    window.open(
      `https://wa.me/${SHOP_CONFIG.primaryWhatsApp}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="estimator"
      className="bg-[#ede8de]/70 border-y border-[#d4af5a]/25 py-14 sm:py-18"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#b38b34] mb-2">
              <Calculator className="w-4 h-4" />
              Smart Material Calculator
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#102127] leading-tight">
              Estimate Gypsum Boards &amp; Putty Instantly
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Enter your room dimensions in feet to get an approximate sheet &amp;
              bag count — then add them directly to your WhatsApp order list.
            </p>
            <p className="text-[11px] text-slate-500 mt-2.5 italic">
              *Approx guide: 32 sq.ft. per 4×8 ft board (+10% cutting) &amp; ~16
              sq.ft./kg for 2-coat wall putty. Confirm final measurement on site.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-8 shadow-xl border border-slate-200/80">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-5">
              <div>
                <label
                  htmlFor="calc-len"
                  className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1"
                >
                  Length (ft)
                </label>
                <input
                  id="calc-len"
                  type="number"
                  min={4}
                  max={200}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-[#f7f5f0] border border-slate-200 font-bold text-[#102127] outline-none focus:border-[#1b3a44]"
                />
              </div>
              <div>
                <label
                  htmlFor="calc-wid"
                  className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1"
                >
                  Width (ft)
                </label>
                <input
                  id="calc-wid"
                  type="number"
                  min={4}
                  max={200}
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-[#f7f5f0] border border-slate-200 font-bold text-[#102127] outline-none focus:border-[#1b3a44]"
                />
              </div>
              <div>
                <label
                  htmlFor="calc-mode"
                  className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1"
                >
                  Type
                </label>
                <select
                  id="calc-mode"
                  value={mode}
                  onChange={(e) =>
                    setMode(e.target.value as "ceiling" | "both")
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#f7f5f0] border border-slate-200 font-bold text-[#102127] outline-none focus:border-[#1b3a44]"
                >
                  <option value="ceiling">False Ceiling</option>
                  <option value="both">Ceiling + Walls</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#102127] text-white mb-5">
              <div className="text-center sm:text-left">
                <div className="text-[10px] sm:text-xs text-white/60 uppercase tracking-wider">
                  Area
                </div>
                <div className="font-serif text-lg sm:text-2xl font-bold text-[#d4af5a] mt-0.5">
                  {totalArea} sq.ft
                </div>
              </div>
              <div className="text-center sm:text-left border-l border-white/10 pl-3">
                <div className="text-[10px] sm:text-xs text-white/60 uppercase tracking-wider">
                  Gypsum
                </div>
                <div className="font-serif text-lg sm:text-2xl font-bold text-white mt-0.5">
                  {gypsumSheets} Sheets
                </div>
              </div>
              <div className="text-center sm:text-left border-l border-white/10 pl-3">
                <div className="text-[10px] sm:text-xs text-white/60 uppercase tracking-wider">
                  Putty (20kg)
                </div>
                <div className="font-serif text-lg sm:text-2xl font-bold text-white mt-0.5">
                  {puttyBags} {puttyBags === 1 ? "Bag" : "Bags"}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => onAddEstimate(gypsumSheets, puttyBags)}
                className="flex-1 gold-gradient text-[#102127] font-bold py-3 px-5 rounded-full inline-flex items-center justify-center gap-2 shadow hover:brightness-105 transition active:scale-95 text-sm"
              >
                <PlusCircle className="w-4 h-4" />
                Add Estimate to List
              </button>
              <button
                type="button"
                onClick={handleAskQuote}
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-5 rounded-full inline-flex items-center justify-center gap-2 shadow transition active:scale-95 text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Get Quote on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}