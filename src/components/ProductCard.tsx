"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Plus } from "lucide-react";
import type { CatalogProduct } from "@/data/catalog";

const WHATSAPP_NUMBER = "9779804244395";

interface ProductCardProps {
  product: CatalogProduct;
  lang: "en" | "ne";
  inList?: boolean;
  onAdd?: (product: CatalogProduct) => void;
}

export default function ProductCard({
  product,
  lang,
  inList = false,
  onAdd,
}: ProductCardProps) {
  const isNe = lang === "ne";

  const title = isNe ? product.nameNe : product.name;
  const subtitle = isNe ? product.subtitleNe : product.subtitle;
  const category = isNe ? product.categoryNe : product.category;
  const description = isNe ? product.descriptionNe : product.description;
  const unit = isNe ? product.unitNe : product.unit;

  const waMessage = isNe
    ? `नमस्ते ARK Decor Center, मलाई "${product.nameNe} (${product.name})" को अहिलेको रेट र स्टक जानकारी चाहियो।`
    : `Hello ARK Decor Center, please share the latest rate and availability for "${product.name}".`;

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    waMessage
  )}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-[0_2px_10px_rgba(14,22,26,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/70 hover:shadow-[0_14px_30px_rgba(14,22,26,0.12)]">
      {/* Product Image Area */}
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F4F1EA]"
        aria-label={title}
      >
        <Image
          src={product.image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Subtle bottom gradient for polish */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0E161A]/35 to-transparent" />

        {/* Category Pill (Top Left) */}
        <span className="absolute left-3 top-3 max-w-[65%] truncate rounded-full bg-[#0E161A]/85 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#F3D98B] backdrop-blur-sm">
          {category}
        </span>

        {/* Optional Feature Badge (Top Right) */}
        {product.badge ? (
          <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C96B] px-2.5 py-1 text-[10px] font-bold text-[#0E161A] shadow-sm">
            {product.badge}
          </span>
        ) : null}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Title + Subtitle */}
        <Link href={`/products/${product.id}`} className="block">
          <h3 className="line-clamp-2 text-[16px] font-bold leading-snug text-[#0E161A] transition-colors group-hover:text-[#8A6D1F] sm:text-[17px]">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-1 line-clamp-1 text-xs font-semibold text-[#8A6D1F]">
              {subtitle}
            </p>
          ) : null}
        </Link>

        {/* Description */}
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
          {description}
        </p>

        {/* Price / Rate on WhatsApp Row */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#EFECE4] pt-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-0 items-center gap-1.5 rounded-lg bg-[#FDF8E7] px-2.5 py-1.5 text-xs font-bold text-[#7A5E14] ring-1 ring-[#D4AF37]/45 transition-colors hover:bg-[#D4AF37] hover:text-[#0E161A]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {isNe ? "दर WhatsApp मा" : "Rate on WhatsApp"}
            </span>
          </a>

          {unit ? (
            <span className="shrink-0 rounded-md bg-[#F4F1EA] px-2 py-1 text-[10px] font-semibold text-slate-600">
              {unit}
            </span>
          ) : null}
        </div>

        {/* Actions */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.id}`}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#0E161A]/15 bg-[#F8F6F1] px-3 py-2.5 text-xs font-semibold text-[#0E161A] transition-colors hover:border-[#0E161A] hover:bg-[#0E161A] hover:text-white"
          >
            <span>{isNe ? "विवरण" : "Details"}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <button
            type="button"
            onClick={() => onAdd?.(product)}
            className={`inline-flex items-center justify-center gap-1 rounded-xl px-3 py-2.5 text-xs font-bold transition-all ${
              inList
                ? "bg-[#15803D] text-white shadow-sm hover:bg-[#166534]"
                : "bg-[#0E161A] text-[#F3D98B] shadow-sm hover:bg-[#1B2A32]"
            }`}
          >
            {inList ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>{isNe ? "थपियो" : "Added"}</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5 shrink-0" />
                <span>{isNe ? "थप्नुहोस्" : "Add to List"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}