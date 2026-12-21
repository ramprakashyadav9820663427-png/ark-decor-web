"use client";

import { useState } from "react";
import { Plus, MessageCircle, Eye, Check } from "lucide-react";
import { Product, SHOP_CONFIG } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product, variant: string, qty: number) => void;
  onView: (product: Product) => void;
}

const FALLBACK_GRADIENT: Record<Product["category"], string> = {
  Boards: "from-[#1e3a44] to-[#0f2026]",
  "Ceilings & Tiles": "from-[#254956] to-[#102127]",
  "Cornice & P.O.P.": "from-[#5c4928] to-[#18292f]",
  "Wall Finishes": "from-[#394b52] to-[#102127]",
};

export default function ProductCard({
  product,
  onAdd,
  onView,
}: ProductCardProps) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product, selectedVariant, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleInstantWhatsApp = () => {
    const siteUrl =
      typeof window !== "undefined" &&
      window.location.origin.startsWith("http") &&
      !window.location.hostname.includes("localhost")
        ? window.location.origin
        : "";

    const lines = [
      `Namaste ${SHOP_CONFIG.businessName}!`,
      "I would like to check the price & availability for:",
      `• *${product.name}* — ${selectedVariant}`,
    ];
    if (siteUrl) lines.push(`• Photo: ${siteUrl}${product.image}`);
    lines.push("Please share your best rate.");

    window.open(
      `https://wa.me/${SHOP_CONFIG.primaryWhatsApp}?text=${encodeURIComponent(
        lines.join("\n")
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <article className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Image Area */}
      <button
        type="button"
        onClick={() => onView(product)}
        className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${
          FALLBACK_GRADIENT[product.category]
        } text-left group`}
      >
        {!imgError && (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}

        {imgError && (
          <div className="w-full h-full flex flex-col items-center justify-center px-4 text-center">
            <span className="font-serif text-xl font-bold text-[#d4af5a]">
              {product.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/65 mt-1">
              {product.category}
            </span>
          </div>
        )}

        {/* Badge */}
        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#102127]/90 text-[#d4af5a] text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm shadow">
          {product.badge}
        </span>

        {/* Quick View Icon */}
        <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 text-[#102127] flex items-center justify-center shadow opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition">
          <Eye className="w-4 h-4" />
        </span>
      </button>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="text-[10px] font-bold uppercase tracking-wider text-[#b38b34]">
          {product.category}
        </div>
        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#102127] mt-0.5 leading-snug">
          {product.name}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2 flex-1 leading-relaxed">
          {product.shortDesc}
        </p>

        {/* Variant Selector */}
        <div className="mt-3">
          <label
            htmlFor={`var-${product.id}`}
            className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400 mb-1"
          >
            Select Size / Pack
          </label>
          <select
            id={`var-${product.id}`}
            value={selectedVariant}
            onChange={(e) => setSelectedVariant(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-[#f7f5f0] border border-slate-200 text-xs font-semibold text-[#102127] outline-none focus:border-[#1b3a44] transition"
          >
            {product.variants.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

        {/* Price Tag */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-bold text-[#1b3a44] bg-[#1b3a44]/10 px-2.5 py-1 rounded-md">
            {product.price ?? "Rate on WhatsApp"}
          </span>
          <span className="text-[11px] font-medium text-emerald-700">
            In Stock
          </span>
        </div>

        {/* Buttons */}
        <div className="mt-3.5 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleInstantWhatsApp}
            className="py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition active:scale-95"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Ask Rate
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className={`py-2.5 px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition active:scale-95 ${
              justAdded
                ? "bg-emerald-700 text-white"
                : "bg-[#102127] hover:bg-[#1b3a44] text-[#d4af5a]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                Add List
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}