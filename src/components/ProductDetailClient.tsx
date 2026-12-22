"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import Navbar, { type Lang } from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import CartDrawer, { type CartItem } from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import {
  LANDLINE_NUMBER,
  PRIMARY_PHONE,
  WHATSAPP_NUMBER,
  type CatalogProduct,
} from "@/data/catalog";

const CART_STORAGE_KEY = "ark_decor_order_list_v2";

interface ProductDetailClientProps {
  product: CatalogProduct;
  related: CatalogProduct[];
}

function normalizeSpecs(
  specs: unknown
): Array<{ label: string; value: string }> {
  if (!specs) return [];
  if (Array.isArray(specs)) {
    return specs
      .filter(
        (item): item is { label?: string; key?: string; value?: string } =>
          typeof item === "object" && item !== null
      )
      .map((item) => ({
        label: String(item.label ?? item.key ?? ""),
        value: String(item.value ?? ""),
      }))
      .filter((item) => item.label && item.value);
  }
  if (typeof specs === "object") {
    return Object.entries(specs as Record<string, unknown>)
      .filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== "")
      .map(([k, v]) => ({
        label: k,
        value: String(v),
      }));
  }
  return [];
}

function normalizeList(val: unknown): string[] {
  if (!val) return [];
  if (Array.isArray(val)) {
    return val.map((v) => String(v)).filter(Boolean);
  }
  if (typeof val === "string" && val.trim()) {
    return [val.trim()];
  }
  return [];
}

export default function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>("en");
  const [qty, setQty] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const isNe = lang === "ne";

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCartItems(parsed);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems, hydrated]);

  const title = isNe ? product.nameNe : product.name;
  const subtitle = isNe ? product.subtitleNe : product.subtitle;
  const category = isNe ? product.categoryNe : product.category;
  const description = isNe ? product.descriptionNe : product.description;
  const unit = isNe ? product.unitNe : product.unit;

  const highlights = normalizeList(
    isNe ? product.highlightsNe : product.highlights
  );
  const bestFor = normalizeList(isNe ? product.bestForNe : product.bestFor);
  const specRows = normalizeSpecs(product.specs);

  const cartIds = useMemo(
    () => new Set(cartItems.map((i) => i.id)),
    [cartItems]
  );

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.qty, 0),
    [cartItems]
  );

  const waMessage = isNe
    ? `नमस्ते ARK Decor Center, मलाई "${product.nameNe} (${product.name})" (${qty} ${product.unitNe || "unit"}) को अहिलेको रेट र स्टक जानकारी चाहियो।`
    : `Hello ARK Decor Center, please share the latest rate and availability for "${product.name}" (Qty: ${qty} ${product.unit || "unit"}).`;

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    waMessage
  )}`;

  const handleAddProduct = (target: CatalogProduct, amount = 1) => {
    const key = `${target.id}::default`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, qty: i.qty + amount } : i
        );
      }
      return [
        ...prev,
        {
          key,
          id: target.id,
          name: target.name,
          variant: target.subtitle || target.category,
          unitLabel: target.unit || "Unit",
          image: target.image,
          qty: amount,
        },
      ];
    });
  };

  const handleMainAdd = () => {
    handleAddProduct(product, qty);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => setCartItems([]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F6F5F1] text-[#0E161A]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "ne" : "en"))}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (val.trim().length > 1) {
            router.push("/#catalog");
          }
        }}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#catalog"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E0D5] bg-white px-3.5 py-2 text-xs font-bold text-[#0E161A] shadow-sm transition-colors hover:border-[#D4AF37] hover:bg-[#0E161A] hover:text-[#F3D98B]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{isNe ? "सबै ३० सामग्रीमा फर्कनुहोस्" : "Back to All Products"}</span>
          </Link>

          <span className="rounded-full bg-[#0E161A] px-3 py-1 text-[11px] font-semibold text-[#F3D98B]">
            {category}
          </span>
        </div>

        {/* Main Daraz-Style Product Showcase */}
        <div className="grid gap-8 rounded-3xl border border-[#E5E0D5] bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12">
          {/* Left: Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EFECE4] bg-[#F4F1EA]">
              <Image
                src={product.image}
                alt={title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {product.badge ? (
                <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C96B] px-3 py-1 text-xs font-bold text-[#0E161A] shadow-sm">
                  {product.badge}
                </span>
              ) : null}
            </div>

            {/* Trust strip under image */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-[#EFECE4] bg-[#FAF8F3] p-2.5">
                <ShieldCheck className="mx-auto h-4 w-4 text-[#8A6D1F]" />
                <p className="mt-1 text-[10px] font-semibold text-slate-700">
                  {isNe ? "ओरिजिनल स्टक" : "Genuine Stock"}
                </p>
              </div>
              <div className="rounded-xl border border-[#EFECE4] bg-[#FAF8F3] p-2.5">
                <Clock className="mx-auto h-4 w-4 text-[#8A6D1F]" />
                <p className="mt-1 text-[10px] font-semibold text-slate-700">
                  8 AM – 7 PM
                </p>
              </div>
              <div className="rounded-xl border border-[#EFECE4] bg-[#FAF8F3] p-2.5">
                <MapPin className="mx-auto h-4 w-4 text-[#8A6D1F]" />
                <p className="mt-1 text-[10px] font-semibold text-slate-700">
                  Narayangadh
                </p>
              </div>
            </div>
          </div>

          {/* Right: Details & Actions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A6D1F]">
                {category}
              </p>
              <h1 className="mt-1.5 text-2xl font-bold leading-tight text-[#0E161A] sm:text-3xl">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-1 text-sm font-semibold text-[#7A5E14]">
                  {subtitle}
                </p>
              ) : null}

              {/* Bilingual alternate name */}
              <p className="mt-1 text-xs text-slate-500">
                {isNe ? product.name : product.nameNe}
              </p>

              {/* Rate box */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/40 bg-[#FDF8E7] p-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5E14]">
                    {isNe ? "बजार तथा होलसेल दर" : "Wholesale & Retail Rate"}
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-[#0E161A]">
                    {isNe ? "WhatsApp मा दर सोध्नुहोस्" : "Rate on WhatsApp"}
                  </p>
                </div>
                {unit ? (
                  <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#0E161A] ring-1 ring-[#D4AF37]/40">
                    {isNe ? "एकाइ:" : "Unit:"} {unit}
                  </span>
                ) : null}
              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-relaxed text-slate-700">
                {description}
              </p>

              {/* Quantity & CTA Buttons */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600">
                    {isNe ? "परिमाण (Qty):" : "Quantity:"}
                  </span>
                  <div className="inline-flex items-center rounded-xl border border-[#E5E0D5] bg-[#F8F6F1]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-[#0E161A] hover:bg-[#EFECE4]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center text-sm font-bold">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-2.5 text-[#0E161A] hover:bg-[#EFECE4]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E8C96B] px-5 py-3.5 text-sm font-bold text-[#0E161A] shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>
                      {isNe ? "WhatsApp मा रेट सोध्नुहोस्" : "Ask Rate on WhatsApp"}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleMainAdd}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold shadow-md transition-colors ${
                      addedFeedback
                        ? "bg-[#15803D] text-white"
                        : "bg-[#0E161A] text-[#F3D98B] hover:bg-[#1B2A32]"
                    }`}
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>{isNe ? "लिस्टमा थपियो" : "Added to List"}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>
                          {isNe ? "अर्डर लिस्टमा थप्नुहोस्" : "Add to Order List"}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-slate-600">
                  <a
                    href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#0E161A] hover:text-[#8A6D1F]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#8A6D1F]" />
                    <span>{PRIMARY_PHONE}</span>
                  </a>
                  <a
                    href="tel:056596904"
                    className="hover:text-[#8A6D1F]"
                  >
                    Landline: {LANDLINE_NUMBER}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights, Best For & Specifications */}
        {(highlights.length > 0 || bestFor.length > 0 || specRows.length > 0) && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {highlights.length > 0 && (
              <div className="rounded-2xl border border-[#E5E0D5] bg-white p-6 shadow-sm lg:col-span-6">
                <h2 className="text-base font-bold text-[#0E161A]">
                  {isNe ? "मुख्य विशेषताहरू" : "Key Highlights"}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6D1F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-6 lg:col-span-6">
              {bestFor.length > 0 && (
                <div className="rounded-2xl border border-[#E5E0D5] bg-white p-6 shadow-sm">
                  <h2 className="text-base font-bold text-[#0E161A]">
                    {isNe ? "कहाँ प्रयोग हुन्छ?" : "Best For"}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {bestFor.map((use, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-[#F4F1EA] px-3 py-1.5 text-xs font-semibold text-[#0E161A]"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {specRows.length > 0 && (
                <div className="rounded-2xl border border-[#E5E0D5] bg-white p-6 shadow-sm">
                  <h2 className="text-base font-bold text-[#0E161A]">
                    {isNe ? "विवरण तालिका (Specs)" : "Product Specifications"}
                  </h2>
                  <dl className="mt-3 divide-y divide-[#EFECE4] text-sm">
                    {specRows.map((row, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-4 py-2.5"
                      >
                        <dt className="font-medium text-slate-500">
                          {row.label}
                        </dt>
                        <dd className="text-right font-semibold text-[#0E161A]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6D1F]">
                  {isNe ? "यो पनि हेर्नुहोस्" : "Related Products"}
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#0E161A] sm:text-2xl">
                  {isNe
                    ? `${category} का अन्य सामग्रीहरू`
                    : `More in ${category}`}
                </h2>
              </div>
              <Link
                href="/#catalog"
                className="text-xs font-bold text-[#8A6D1F] hover:underline"
              >
                {isNe ? "सबै हेर्नुहोस् →" : "View all →"}
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  lang={lang}
                  inList={cartIds.has(item.id)}
                  onAdd={(p) => handleAddProduct(p, 1)}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <FloatingContact />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={handleClearCart}
      />
    </div>
  );
}