"use client";

import { useMemo, useState } from "react";
import {
  Calculator,
  Check,
  Copy,
  Layers,
  MessageCircle,
  Paintbrush,
  PanelTop,
  PlusCircle,
  Grid2x2,
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/catalog";

type CalcMode = "ceiling" | "both" | "tiles" | "panels";
type ServicePreference = "material" | "fitting";
type PanelType = "pvc" | "wpc";

interface MaterialCalculatorProps {
  onAddEstimate: (gypsumSheets: number, puttyBags: number) => void;
  lang?: "en" | "ne";
}

const ROOM_PRESETS = [
  { label: "10×10 Bedroom", length: 10, width: 10, height: 9 },
  { label: "12×14 Living", length: 14, width: 12, height: 10 },
  { label: "14×16 Hall", length: 16, width: 14, height: 10 },
  { label: "10×20 Shop", length: 20, width: 10, height: 10 },
];

export default function MaterialCalculator({
  onAddEstimate,
  lang = "en",
}: MaterialCalculatorProps) {
  const isNe = lang === "ne";

  const [mode, setMode] = useState<CalcMode>("ceiling");
  const [length, setLength] = useState<number>(14);
  const [width, setWidth] = useState<number>(12);
  const [wallHeight, setWallHeight] = useState<number>(9);
  const [panelType, setPanelType] = useState<PanelType>("wpc");
  const [servicePref, setServicePref] = useState<ServicePreference>("fitting");
  const [copied, setCopied] = useState(false);

  const safeLen = Math.max(1, Number(length) || 0);
  const safeWid = Math.max(1, Number(width) || 0);
  const safeHeight = Math.max(1, Number(wallHeight) || 0);

  const results = useMemo(() => {
    const floorArea = Math.round(safeLen * safeWid);
    const wallsArea = Math.round(2 * (safeLen + safeWid) * safeHeight);
    const wallPanelArea = Math.round(safeLen * safeHeight);

    if (mode === "tiles") {
      // 2x2 ft tile = 4 sq.ft, with ~5% cutting wastage
      const tilesNeeded = Math.max(1, Math.ceil((floorArea * 1.05) / 4));
      const tileBoxes = Math.max(1, Math.ceil(tilesNeeded / 10));
      return {
        area: floorArea,
        gypsumSheets: 0,
        puttyBags: 0,
        primerLiters: 0,
        screws: 0,
        tilesNeeded,
        tileBoxes,
        panelsNeeded: 0,
      };
    }

    if (mode === "panels") {
      // PVC sheet ~10 x 0.83 ft (approx 8.3 sq.ft) or WPC louver ~9.5 x 0.5 ft (approx 4.75 sq.ft)
      const panelSqFt = panelType === "pvc" ? 8.3 : 4.75;
      const panelsNeeded = Math.max(
        1,
        Math.ceil((wallPanelArea * 1.1) / panelSqFt)
      );
      return {
        area: wallPanelArea,
        gypsumSheets: 0,
        puttyBags: 0,
        primerLiters: 0,
        screws: 0,
        tilesNeeded: 0,
        tileBoxes: 0,
        panelsNeeded,
      };
    }

    // Gypsum False Ceiling OR Ceiling + 4 Walls
    const totalArea = mode === "both" ? floorArea + wallsArea : floorArea;
    // 4x8 ft gypsum board = 32 sq.ft, with 10% wastage
    const gypsumSheets = Math.max(1, Math.ceil((totalArea * 1.1) / 32));
    // Wall putty approx 16 sq.ft per kg -> 20 kg bag
    const puttyBags = Math.max(1, Math.ceil(totalArea / 16 / 20));
    // Approx 45 drywall screws per board
    const screws = gypsumSheets * 45;
    // Approx 1L primer covers ~110 sq.ft (single coat)
    const primerLiters =
      mode === "both" ? Math.max(1, Math.ceil(totalArea / 110)) : 0;

    return {
      area: totalArea,
      gypsumSheets,
      puttyBags,
      primerLiters,
      screws,
      tilesNeeded: 0,
      tileBoxes: 0,
      panelsNeeded: 0,
    };
  }, [mode, panelType, safeHeight, safeLen, safeWid]);

  const modeLabel = {
    ceiling: isNe ? "Gypsum फल्स सिलिङ" : "Gypsum False Ceiling",
    both: isNe ? "सिलिङ + ४ भित्ता" : "Ceiling + 4 Walls",
    tiles: isNe ? "2×2 सिलिङ टायल" : "2×2 Ceiling Tiles",
    panels:
      panelType === "wpc"
        ? isNe
          ? "WPC Louver भित्ता प्यानल"
          : "WPC Louver Wall Panel"
        : isNe
          ? "PVC भित्ता प्यानल"
          : "PVC Wall Panel",
  }[mode];

  const estimateText = useMemo(() => {
    const prefText =
      servicePref === "fitting"
        ? "Material + Installation (With Fitting)"
        : "Material Only";

    const lines = [
      "Namaste ARK Decor Center!",
      `Work Type: ${modeLabel}`,
      `Preference: ${prefText}`,
      mode === "panels"
        ? `Wall Size: ${safeLen}×${safeHeight} ft (${results.area} sq.ft)`
        : `Room Size: ${safeLen}×${safeWid} ft${
            mode === "both" ? ` (Height: ${safeHeight} ft)` : ""
          }`,
      `Approx Area: ${results.area} sq.ft`,
      "",
      "Estimated Requirement:",
    ];

    if (mode === "ceiling" || mode === "both") {
      lines.push(`- Gypsum Boards (4×8 ft): ${results.gypsumSheets} Sheets`);
      lines.push(`- Wall Putty (20 kg): ${results.puttyBags} Bags`);
      lines.push(`- Drywall Screws: ~${results.screws} Pcs`);
      if (results.primerLiters > 0) {
        lines.push(`- Primer (1 coat approx.): ~${results.primerLiters} L`);
      }
    } else if (mode === "tiles") {
      lines.push(`- 2×2 ft Ceiling Tiles: ${results.tilesNeeded} Tiles`);
      lines.push(`- Approx. Boxes (10/box): ${results.tileBoxes} Boxes`);
    } else {
      lines.push(
        `- ${panelType === "wpc" ? "WPC Louver" : "PVC"} Panels: ${
          results.panelsNeeded
        } Panels`
      );
    }

    lines.push("");
    lines.push("Please share your best rate and site visit availability.");
    return lines.join("\n");
  }, [
    mode,
    modeLabel,
    panelType,
    results,
    safeHeight,
    safeLen,
    safeWid,
    servicePref,
  ]);

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    estimateText
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(estimateText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const tabs: Array<{ id: CalcMode; label: string; icon: React.ReactNode }> = [
    {
      id: "ceiling",
      label: isNe ? "Gypsum सिलिङ" : "Gypsum Ceiling",
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: "both",
      label: isNe ? "सिलिङ + भित्ता" : "Ceiling + Walls",
      icon: <Paintbrush className="h-4 w-4" />,
    },
    {
      id: "tiles",
      label: isNe ? "2×2 टायल" : "2×2 Tiles",
      icon: <Grid2x2 className="h-4 w-4" />,
    },
    {
      id: "panels",
      label: isNe ? "PVC / WPC प्यानल" : "Wall Panel",
      icon: <PanelTop className="h-4 w-4" />,
    },
  ];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E5E0D5] bg-white shadow-[0_12px_35px_rgba(14,22,26,0.07)]">
      {/* Header Strip */}
      <div className="border-b border-[#EFECE4] bg-[#0E161A] px-5 py-6 text-white sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F3D98B] ring-1 ring-[#D4AF37]/40">
              <Calculator className="h-3.5 w-3.5" />
              {isNe ? "स्मार्ट मटेरियल क्याल्कुलेटर" : "Smart Material Calculator"}
            </span>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl">
              {isNe
                ? "कोठाको नाप हालेर तुरुन्त सामग्री हिसाब निकाल्नुहोस्"
                : "Estimate Boards, Tiles, Panels & Putty Instantly"}
            </h2>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              {isNe
                ? "तुरुन्त अनुमान पाउनुहोस् र सिधै WhatsApp मा सही रेट सोध्नुहोस्।"
                : "Get a quick planning estimate and send it straight to WhatsApp for today's wholesale rate."}
            </p>
          </div>

          {/* Service preference toggle */}
          <div className="inline-flex w-fit shrink-0 rounded-xl border border-white/15 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setServicePref("fitting")}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                servicePref === "fitting"
                  ? "bg-[#D4AF37] text-[#0E161A]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {isNe ? "सामान + फिटिङ" : "Material + Fitting"}
            </button>
            <button
              type="button"
              onClick={() => setServicePref("material")}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                servicePref === "material"
                  ? "bg-[#D4AF37] text-[#0E161A]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {isNe ? "सामान मात्र" : "Material Only"}
            </button>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tabs.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? "border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#E8C96B] text-[#0E161A] shadow-sm"
                    : "border-white/15 bg-white/[0.04] text-slate-200 hover:border-[#D4AF37]/50 hover:bg-white/10"
                }`}
              >
                {tab.icon}
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="space-y-5 lg:col-span-6">
          {/* Quick Presets */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {isNe ? "छिटो नाप छान्नुहोस्" : "Quick Room Presets"}
            </p>
            <div className="flex flex-wrap gap-2">
              {ROOM_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setLength(preset.length);
                    setWidth(preset.width);
                    setWallHeight(preset.height);
                  }}
                  className="rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] px-3 py-1.5 text-xs font-semibold text-[#0E161A] transition-colors hover:border-[#D4AF37] hover:bg-[#FDF8E7]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Numeric Inputs */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">
                {mode === "panels"
                  ? isNe
                    ? "भित्ताको चौडाइ (ft)"
                    : "Wall Width (ft)"
                  : isNe
                    ? "लम्बाइ (ft)"
                    : "Room Length (ft)"}
              </label>
              <input
                type="number"
                min={1}
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-4 py-3 text-base font-bold text-[#0E161A] focus:border-[#D4AF37] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
              />
            </div>

            {mode !== "panels" ? (
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  {isNe ? "चौडाइ (ft)" : "Room Width (ft)"}
                </label>
                <input
                  type="number"
                  min={1}
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-4 py-3 text-base font-bold text-[#0E161A] focus:border-[#D4AF37] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                />
              </div>
            ) : (
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  {isNe ? "भित्ताको उचाइ (ft)" : "Wall Height (ft)"}
                </label>
                <input
                  type="number"
                  min={1}
                  value={wallHeight}
                  onChange={(e) => setWallHeight(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-4 py-3 text-base font-bold text-[#0E161A] focus:border-[#D4AF37] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                />
              </div>
            )}

            {mode === "both" ? (
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  {isNe ? "भित्ताको उचाइ (ft)" : "Wall Height (ft)"}
                </label>
                <input
                  type="number"
                  min={1}
                  value={wallHeight}
                  onChange={(e) => setWallHeight(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-4 py-3 text-base font-bold text-[#0E161A] focus:border-[#D4AF37] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                />
              </div>
            ) : null}

            {mode === "panels" ? (
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  {isNe ? "प्यानल प्रकार" : "Panel Type"}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPanelType("wpc")}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      panelType === "wpc"
                        ? "border-[#0E161A] bg-[#0E161A] text-[#F3D98B]"
                        : "border-[#DDD7C9] bg-[#FBF9F5] text-[#0E161A]"
                    }`}
                  >
                    WPC Louver (~9.5×0.5 ft)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanelType("pvc")}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      panelType === "pvc"
                        ? "border-[#0E161A] bg-[#0E161A] text-[#F3D98B]"
                        : "border-[#DDD7C9] bg-[#FBF9F5] text-[#0E161A]"
                    }`}
                  >
                    PVC Wall Panel (~10 ft)
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <p className="rounded-xl bg-[#FAF8F3] p-3 text-[11px] leading-relaxed text-slate-600 ring-1 ring-[#EFECE4]">
            {isNe
              ? "*यो अनुमानित गणना मात्र हो (कटिङ वेस्टेज सहित)। वास्तविक साइट नाप पछि सही मात्रा र आजको होलसेल रेट WhatsApp मा दिइनेछ।"
              : "*Approximate planning estimate (includes standard cutting wastage). Exact quantity and today's wholesale rate are confirmed after site measurement."}
          </p>
        </div>

        {/* Right: Output Cards & Actions */}
        <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
          <div className="grid grid-cols-2 gap-3">
            {/* Total Area */}
            <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#0E161A] p-4 text-white">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#F3D98B]">
                {isNe ? "कुल क्षेत्रफल" : "Total Area"}
              </p>
              <p className="mt-1 text-2xl font-bold sm:text-3xl">
                {results.area}{" "}
                <span className="text-sm font-medium text-slate-300">sq.ft</span>
              </p>
            </div>

            {(mode === "ceiling" || mode === "both") && (
              <>
                <div className="rounded-2xl border border-[#E5E0D5] bg-[#FDF8E7] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5E14]">
                    {isNe ? "Gypsum Board (4×8)" : "Gypsum Boards (4×8)"}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#0E161A] sm:text-3xl">
                    {results.gypsumSheets}{" "}
                    <span className="text-sm font-semibold text-slate-600">
                      {isNe ? "सिट" : "Sheets"}
                    </span>
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5E0D5] bg-[#F8F6F1] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {isNe ? "Wall Putty (20 kg)" : "Wall Putty (20 kg)"}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#0E161A] sm:text-3xl">
                    {results.puttyBags}{" "}
                    <span className="text-sm font-semibold text-slate-600">
                      {isNe ? "बोरा" : results.puttyBags === 1 ? "Bag" : "Bags"}
                    </span>
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5E0D5] bg-[#F8F6F1] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {mode === "both"
                      ? isNe
                        ? "प्राइमर (अनुमान)"
                        : "Primer (1 Coat)"
                      : isNe
                        ? "Drywall स्क्रू"
                        : "Drywall Screws"}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#0E161A] sm:text-3xl">
                    {mode === "both" ? `~${results.primerLiters}` : `~${results.screws}`}{" "}
                    <span className="text-sm font-semibold text-slate-600">
                      {mode === "both" ? "L" : "Pcs"}
                    </span>
                  </p>
                </div>
              </>
            )}

            {mode === "tiles" && (
              <>
                <div className="rounded-2xl border border-[#E5E0D5] bg-[#FDF8E7] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5E14]">
                    {isNe ? "2×2 टायल संख्या" : "2×2 ft Tiles"}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#0E161A] sm:text-3xl">
                    {results.tilesNeeded}{" "}
                    <span className="text-sm font-semibold text-slate-600">
                      {isNe ? "पिस" : "Tiles"}
                    </span>
                  </p>
                </div>

                <div className="col-span-2 rounded-2xl border border-[#E5E0D5] bg-[#F8F6F1] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {isNe ? "अनुमानित बक्स (१० टायल/बक्स)" : "Approx. Boxes (10 tiles/box)"}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#0E161A]">
                    {results.tileBoxes}{" "}
                    <span className="text-sm font-semibold text-slate-600">
                      {results.tileBoxes === 1 ? "Box" : "Boxes"}
                    </span>
                  </p>
                </div>
              </>
            )}

            {mode === "panels" && (
              <div className="rounded-2xl border border-[#E5E0D5] bg-[#FDF8E7] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5E14]">
                  {panelType === "wpc" ? "WPC Louver Panels" : "PVC Wall Panels"}
                </p>
                <p className="mt-1 text-2xl font-bold text-[#0E161A] sm:text-3xl">
                  {results.panelsNeeded}{" "}
                  <span className="text-sm font-semibold text-slate-600">
                    {isNe ? "पिस" : "Panels"}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E8C96B] px-5 py-3.5 text-sm font-bold text-[#0E161A] shadow-md transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {isNe
                  ? "WhatsApp मा सही रेट पाउनुहोस्"
                  : "Send Estimate on WhatsApp"}
              </span>
            </a>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {(mode === "ceiling" || mode === "both") ? (
                <button
                  type="button"
                  onClick={() =>
                    onAddEstimate(results.gypsumSheets, results.puttyBags)
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E161A] px-4 py-3 text-xs font-bold text-[#F3D98B] transition-colors hover:bg-[#1B2A32]"
                >
                  <PlusCircle className="h-4 w-4" />
                  <span>
                    {isNe ? "अर्डर लिस्टमा थप्नुहोस्" : "Add to Order List"}
                  </span>
                </button>
              ) : null}

              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[#DDD7C9] bg-[#F8F6F1] px-4 py-3 text-xs font-bold text-[#0E161A] transition-colors hover:border-[#0E161A] hover:bg-white ${
                  mode === "ceiling" || mode === "both" ? "" : "sm:col-span-2"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#15803D]" />
                    <span>{isNe ? "कपी भयो" : "Copied!"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{isNe ? "हिसाब कपी गर्नुहोस्" : "Copy Estimate"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}