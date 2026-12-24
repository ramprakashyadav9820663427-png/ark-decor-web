"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  MessageCircle,
  Paintbrush,
  PanelTop,
  Phone,
  Search,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import Navbar, { type Lang } from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CartDrawer, { type CartItem } from "@/components/CartDrawer";
import InstallationService from "@/components/InstallationService";
import MaterialCalculator from "@/components/MaterialCalculator";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import {
  CATALOG,
  CATEGORIES,
  LANDLINE_NUMBER,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  WHATSAPP_NUMBER,
  type CatalogProduct,
  type CategoryId,
} from "@/data/catalog";

const CART_STORAGE_KEY = "ark_decor_order_list_v2";

function getCategoryIcon(id: CategoryId) {
  switch (id) {
    case "Boards & Ceilings":
      return <Layers className="h-5 w-5" />;
    case "Wall Panels & ACP":
      return <PanelTop className="h-5 w-5" />;
    case "Paints & Primers":
      return <Paintbrush className="h-5 w-5" />;
    case "Wall Finish & Decor":
      return <Sparkles className="h-5 w-5" />;
    case "Hardware & Tools":
      return <Wrench className="h-5 w-5" />;
    default:
      return <LayoutGrid className="h-5 w-5" />;
  }
}

function mapDbProductToCatalog(doc: Record<string, unknown>): CatalogProduct | null {
  const name = typeof doc.name === "string" ? doc.name.trim() : "";
  const id =
    (typeof doc.slug === "string" && doc.slug.trim()) ||
    (typeof doc.id === "string" && doc.id.trim()) ||
    (typeof doc._id === "string" && doc._id.trim()) ||
    "";

  if (!name || !id) return null;

  const rawCategory =
    typeof doc.category === "string" ? doc.category.trim() : "Boards & Ceilings";
  const matchedCat = CATEGORIES.find((c) => c.id === rawCategory);
  const category: Exclude<CategoryId, "All"> =
    matchedCat && matchedCat.id !== "All" ? matchedCat.id : "Boards & Ceilings";

  const image =
    (typeof doc.image === "string" && doc.image.trim()) ||
    (typeof doc.imageUrl === "string" && doc.imageUrl.trim()) ||
    "/images/ark-banner.jpg";

  const nameNe =
    typeof doc.nameNe === "string" && doc.nameNe.trim()
      ? doc.nameNe.trim()
      : name;
  const subtitle =
    typeof doc.subtitle === "string" ? doc.subtitle.trim() : "";
  const subtitleNe =
    typeof doc.subtitleNe === "string" && doc.subtitleNe.trim()
      ? doc.subtitleNe.trim()
      : subtitle;
  const description =
    typeof doc.description === "string" ? doc.description.trim() : "";
  const descriptionNe =
    typeof doc.descriptionNe === "string" && doc.descriptionNe.trim()
      ? doc.descriptionNe.trim()
      : description;
  const unit =
    typeof doc.unit === "string" && doc.unit.trim() ? doc.unit.trim() : "Unit";
  const badge =
    typeof doc.badge === "string" && doc.badge.trim()
      ? doc.badge.trim()
      : undefined;

  return {
    id,
    name,
    nameNe,
    subtitle,
    subtitleNe,
    category,
    categoryNe: matchedCat ? matchedCat.labelNe : category,
    description,
    descriptionNe,
    unit,
    image,
    badge,
    price: typeof doc.price === "number" ? doc.price : undefined,
  } as CatalogProduct;
}

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [dbProducts, setDbProducts] = useState<CatalogProduct[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const isNe = lang === "ne";

  // Load saved order list from localStorage after mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCartItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Load live MongoDB products from public API
  useEffect(() => {
    let active = true;
    async function loadDbProducts() {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !Array.isArray(data?.products)) return;
        const mapped = data.products
          .map((item: Record<string, unknown>) => mapDbProductToCatalog(item))
          .filter((item: CatalogProduct | null): item is CatalogProduct => item !== null);
        setDbProducts(mapped);
      } catch {
        // Keep static catalog visible if API fails
      }
    }
    loadDbProducts();
    return () => {
      active = false;
    };
  }, []);

  // Persist order list changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors
    }
  }, [cartItems, hydrated]);

  // Auto-hide toast notification
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Merge MongoDB products (newest first) with static catalog, avoiding duplicate IDs
  const allProducts = useMemo(() => {
    const dbIds = new Set(dbProducts.map((p) => p.id));
    return [...dbProducts, ...CATALOG.filter((p) => !dbIds.has(p.id))];
  }, [dbProducts]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: allProducts.length };
    for (const item of allProducts) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProducts.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        item.name,
        item.nameNe,
        item.subtitle,
        item.subtitleNe,
        item.category,
        item.categoryNe,
        item.description,
        item.descriptionNe,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [allProducts, activeCategory, searchQuery]);

  const cartIds = useMemo(
    () => new Set(cartItems.map((c) => c.id)),
    [cartItems]
  );

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (val.trim() && activeCategory !== "All") {
      setActiveCategory("All");
    }
  };

  const handleAddToCart = (product: CatalogProduct) => {
    const key = `${product.id}::default`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          variant: product.subtitle || product.category,
          unitLabel: product.unit || "Unit",
          image: product.image,
          qty: 1,
        },
      ];
    });
    showToast(
      isNe
        ? `"${product.nameNe}" लिस्टमा थपियो`
        : `Added "${product.name}" to Order List`
    );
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

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleAddEstimate = (gypsumSheets: number, puttyBags: number) => {
    const gypsum = allProducts.find((p) => p.id === "gypsum-board");
    const putty = allProducts.find((p) => p.id === "wall-putty");

    setCartItems((prev) => {
      const next = [...prev];

      if (gypsum && gypsumSheets > 0) {
        const key = `${gypsum.id}::estimate`;
        const idx = next.findIndex((i) => i.key === key);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + gypsumSheets };
        } else {
          next.push({
            key,
            id: gypsum.id,
            name: gypsum.name,
            variant: "Calculator Estimate",
            unitLabel: gypsum.unit || "Sheet",
            image: gypsum.image,
            qty: gypsumSheets,
          });
        }
      }

      if (putty && puttyBags > 0) {
        const key = `${putty.id}::estimate`;
        const idx = next.findIndex((i) => i.key === key);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + puttyBags };
        } else {
          next.push({
            key,
            id: putty.id,
            name: putty.name,
            variant: "Calculator Estimate",
            unitLabel: putty.unit || "Bag",
            image: putty.image,
            qty: puttyBags,
          });
        }
      }

      return next;
    });

    setCartOpen(true);
    showToast(
      isNe
        ? "क्याल्कुलेटर अनुमान लिस्टमा थपियो"
        : "Estimate added to Order List"
    );
  };

  const handleSelectCategory = (id: CategoryId) => {
    setActiveCategory(id);
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeCategoryInfo = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F6F5F1] text-[#0E161A]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "ne" : "en"))}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />

      <main>
        <Hero lang={lang} />

        {/* Daraz-Style Shop by Category Showcase */}
        <section className="mx-auto max-w-7xl px-4 pt-10 pb-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6D1F]">
                {isNe ? "श्रेणी अनुसार छान्नुहोस्" : "Shop by Category"}
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0E161A] sm:text-3xl">
                {isNe
                  ? `${allProducts.length}+ जिप्सम, बोर्ड र इन्टेरियर सामग्री`
                  : `${allProducts.length} Real Interior & Ceiling Products`}
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-600 sm:text-sm">
              {isNe
                ? "रेट र होलसेल अर्डर WhatsApp मा तुरुन्त"
                : "Instant rate & wholesale orders on WhatsApp"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              const count = categoryCounts[cat.id] ?? 0;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`group flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                    selected
                      ? "border-[#D4AF37] bg-[#0E161A] text-white shadow-[0_10px_24px_rgba(14,22,26,0.18)]"
                      : "border-[#E5E0D5] bg-white text-[#0E161A] shadow-sm hover:-translate-y-0.5 hover:border-[#D4AF37]/70 hover:shadow-md"
                  }`}
                >
                  <div
                    className={`mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      selected
                        ? "bg-[#D4AF37] text-[#0E161A]"
                        : "bg-[#F4F1EA] text-[#8A6D1F] group-hover:bg-[#FDF8E7]"
                    }`}
                  >
                    {getCategoryIcon(cat.id)}
                  </div>
                  <span className="line-clamp-2 text-xs font-bold leading-snug sm:text-[13px]">
                    {isNe ? cat.labelNe : cat.label}
                  </span>
                  <span
                    className={`mt-1 text-[11px] font-medium ${
                      selected ? "text-[#F3D98B]" : "text-slate-500"
                    }`}
                  >
                    {count} {isNe ? "सामग्री" : count === 1 ? "item" : "items"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Full Product Catalog Grid */}
        <section
          id="catalog"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8"
        >
          {/* Filter + Search Bar */}
          <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#E5E0D5] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#0E161A] sm:text-xl">
                {activeCategoryInfo
                  ? isNe
                    ? activeCategoryInfo.labelNe
                    : activeCategoryInfo.label
                  : isNe
                    ? "सबै सामग्रीहरू"
                    : "All Products"}
              </h3>
              <p className="text-xs text-slate-600 sm:text-sm">
                {isNe
                  ? `${filteredProducts.length} वटा सामग्री देखाइएको छ`
                  : `Showing ${filteredProducts.length} of ${allProducts.length} products`}
                {searchQuery.trim()
                  ? isNe
                    ? ` ("${searchQuery.trim()}" को लागि)`
                    : ` for "${searchQuery.trim()}"`
                  : ""}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={
                    isNe
                      ? "बोर्ड, पेन्ट, टायल खोज्नुहोस्..."
                      : "Search boards, paints, panels..."
                  }
                  className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] py-2.5 pl-9 pr-9 text-sm text-[#0E161A] placeholder:text-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : null}
              </div>

              {(activeCategory !== "All" || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="rounded-xl border border-[#0E161A]/15 bg-[#F8F6F1] px-3.5 py-2.5 text-xs font-bold text-[#0E161A] transition-colors hover:bg-[#0E161A] hover:text-white"
                >
                  {isNe ? "रिसेट" : "Reset"}
                </button>
              )}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  inList={cartIds.has(product.id)}
                  onAdd={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#D4AF37]/60 bg-white px-6 py-16 text-center">
              <p className="text-lg font-bold text-[#0E161A]">
                {isNe
                  ? "कुनै सामग्री फेला परेन"
                  : "No matching products found"}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {isNe
                  ? "अर्को शब्द खोज्नुहोस् वा सबै सामग्री हेर्नुहोस्।"
                  : `Try another keyword or reset your filters to view all ${allProducts.length} products.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex items-center rounded-xl bg-[#0E161A] px-5 py-2.5 text-xs font-bold text-[#F3D98B] hover:bg-[#1B2A32]"
              >
                {isNe
                  ? `सबै ${allProducts.length} सामग्री हेर्नुहोस्`
                  : `View All ${allProducts.length} Products`}
              </button>
            </div>
          )}
        </section>

        {/* Supply + Installation / With-Fitting Service Section */}
        <InstallationService lang={lang} />

        {/* Material Calculator Section */}
        <section
          id="calculator"
          className="scroll-mt-24 border-y border-[#E5E0D5] bg-[#EFECE4]/60 py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <MaterialCalculator onAddEstimate={handleAddEstimate} />
          </div>
        </section>

        {/* Showroom & Direct Contact Section */}
        <section
          id="contact"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#0E161A] text-white shadow-xl">
            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <span className="inline-block rounded-full bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F3D98B] ring-1 ring-[#D4AF37]/40">
                  {isNe
                    ? "नारायणगढ, चितवन शोरूम"
                    : "Narayangadh, Chitwan Showroom"}
                </span>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {isNe
                    ? "होलसेल र खुद्रा अर्डरको लागि सिधै सम्पर्क गर्नुहोस्"
                    : "Visit or Call ARK Decor Center for Wholesale Rates"}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                  {isNe
                    ? "प्रोप्राइटर: अशोक जयसवाल। जिप्सम बोर्ड, फल्स सिलिङ टायल, PVC / WPC प्यानल, ज्यास्मिन पेन्ट्स र हार्डवेयर सामग्रीको भरपर्दो थोक तथा खुद्रा पसल।"
                    : "Proprietor: Ashok Jaiswal. Trusted wholesale and retail supplier of gypsum boards, false ceiling tiles, PVC & WPC wall panels, Jasmine Paints, Cornice Butta, and installation hardware."}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      "Hello ARK Decor Center, I would like to inquire about wholesale/retail rates."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E8C96B] px-5 py-3 text-sm font-bold text-[#0E161A] shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{isNe ? "WhatsApp गर्नुहोस्" : "Chat on WhatsApp"}</span>
                  </a>
                  <a
                    href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37] hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4 text-[#F3D98B]" />
                    <span>{PRIMARY_PHONE}</span>
                  </a>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm lg:col-span-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F3D98B]" />
                  <div>
                    <p className="font-semibold text-white">
                      {isNe ? "ठेगाना" : "Address"}
                    </p>
                    <p className="text-slate-300">
                      Sangam Road, Belchowk, Bharatpur-3, Narayangadh, Chitwan
                      (opposite Hamro Bakery / Masjid Galli)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F3D98B]" />
                  <div>
                    <p className="font-semibold text-white">
                      {isNe ? "फोन नम्बरहरू" : "Direct Numbers"}
                    </p>
                    <div className="mt-0.5 flex flex-col gap-0.5 text-slate-300">
                      <a
                        href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
                        className="hover:text-[#F3D98B]"
                      >
                        {PRIMARY_PHONE} (Primary / WhatsApp)
                      </a>
                      <a
                        href={`tel:${SECONDARY_PHONE.replace(/\s+/g, "")}`}
                        className="hover:text-[#F3D98B]"
                      >
                        {SECONDARY_PHONE}
                      </a>
                      <a
                        href="tel:056596904"
                        className="hover:text-[#F3D98B]"
                      >
                        Landline: {LANDLINE_NUMBER}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F3D98B]" />
                  <div>
                    <p className="font-semibold text-white">
                      {isNe ? "पसल खुल्ने समय" : "Opening Hours"}
                    </p>
                    <p className="text-slate-300">
                      {isNe
                        ? "बिहान ८:०० – बेलुका ७:०० (दैनिक)"
                        : "8:00 AM – 7:00 PM Daily"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F3D98B]" />
                  <div>
                    <p className="font-semibold text-white">
                      {isNe ? "इमेल" : "Email"}
                    </p>
                    <a
                      href="mailto:arkdecorcenter395@gmail.com"
                      className="text-slate-300 hover:text-[#F3D98B]"
                    >
                      arkdecorcenter395@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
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

      {/* Toast Notification */}
      {toastMessage ? (
        <div className="fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#0E161A] px-4 py-2.5 text-xs font-semibold text-white shadow-xl ring-1 ring-[#D4AF37]/50 sm:text-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F3D98B]" />
          <span>{toastMessage}</span>
        </div>
      ) : null}
    </div>
  );
}
