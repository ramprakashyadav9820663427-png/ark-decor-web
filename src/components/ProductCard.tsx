"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, ArrowRight, MessageCircle } from "lucide-react";
import type { Lang } from "./Navbar";

export interface CatalogItem {
  id: string;
  name: string;
  nameNe: string;
  category: string;
  categoryNe: string;
  image: string;
  description: string;
  descriptionNe: string;
  price: number | null;
  unit: string;
  unitNe: string;
  badge?: string;
}

interface ProductCardProps {
  product: CatalogItem;
  lang: Lang;
  onAddToCart: (product: CatalogItem) => void;
}

export default function ProductCard({
  product,
  lang,
  onAddToCart,
}: ProductCardProps) {
  const isNe = lang === "ne";

  return (
    <article className="group rounded-2xl bg-white border border-stone-200 hover:border-[#C9A227] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      {/* Clickable Image -> Dedicated Product Page */}
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-[4/3] w-full bg-stone-100 overflow-hidden"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          quality={75}
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#111A1E]/90 text-[#F3D98B] text-[10px] font-bold uppercase tracking-wider border border-[#D4AF37]/40">
            {product.badge}
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9A7B16]">
          {isNe ? product.categoryNe : product.category}
        </span>

        <Link
          href={`/products/${product.id}`}
          className="mt-1 text-base font-bold text-[#111A1E] group-hover:text-[#9A7B16] transition line-clamp-1"
        >
          {isNe ? product.nameNe : product.name}
        </Link>

        <p className="mt-1.5 text-xs sm:text-sm text-stone-600 line-clamp-2 flex-1">
          {isNe ? product.descriptionNe : product.description}
        </p>

        {/* Rate / Unit */}
        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            {product.price !== null ? (
              <p className="text-sm font-bold text-[#111A1E]">
                Rs. {product.price}{" "}
                <span className="text-xs font-normal text-stone-500">
                  / {isNe ? product.unitNe : product.unit}
                </span>
              </p>
            ) : (
              <p className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                <MessageCircle className="w-3.5 h-3.5" />
                {isNe ? "WhatsApp मा रेट बुझ्नुहोस्" : "Rate on WhatsApp"}
              </p>
            )}
          </div>
          <Link
            href={`/products/${product.id}`}
            className="text-xs font-semibold text-[#111A1E] hover:text-[#9A7B16] inline-flex items-center gap-1 shrink-0"
          >
            {isNe ? "विवरण" : "Details"}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Add to Order CTA */}
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="mt-3 w-full py-2.5 rounded-xl bg-[#111A1E] hover:bg-[#C9A227] text-[#F3D98B] hover:text-[#10181C] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {isNe ? "अर्डर लिस्टमा थप्नुहोस्" : "Add to Order List"}
        </button>
      </div>
    </article>
  );
}