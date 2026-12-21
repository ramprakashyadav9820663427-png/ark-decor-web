"use client";

import { useEffect, useState } from "react";
import {
  X,
  Check,
  ShoppingBag,
  MessageCircle,
  Layers,
  BadgeCheck,
  PackageSearch,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import MaterialCalculator from "@/components/MaterialCalculator";
import Footer from "@/components/Footer";
import {
  CATEGORIES,
  PRODUCTS,
  Product,
  SHOP_CONFIG,
} from "@/data/products";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVariant, setModalVariant] = useState("");
  const [modalQty, setModalQty] = useState(5);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ark_decor_cart_v1");
      if (saved) setCart(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ark_decor_cart_v1", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  };

  const handleAddToCart = (product: Product, variant: string, qty: number) => {
    const key = `${product.id}__${variant}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          variant,
          unitLabel: product.unitLabel,
          image: product.image,
          qty,
        },
      ];
    });
    showToast(`Added ${qty} × ${product.name}`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleAddEstimate = (gypsumSheets: number, puttyBags: number) => {
    const gypsum = PRODUCTS.find((p) => p.id === "gypsum-board");
    const putty = PRODUCTS.find((p) => p.id === "wall-putty");
    if (gypsum) handleAddToCart(gypsum, gypsum.variants[0], gypsumSheets);
    if (putty) handleAddToCart(putty, putty.variants[0], puttyBags);
    setCartOpen(true);
  };

  const openModal = (p: Product) => {
    setSelectedProduct(p);
    setModalVariant(p.variants[0]);
    setModalQty(5);
  };

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const totalCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        cartCount={totalCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setCartOpen(true)}
      />

      <Hero
        onSelectCategory={setActiveCategory}
        onOpenCart={() => setCartOpen(true)}
      />

      <main
        id="products"
        className="max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 py-10 sm:py-14"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#b38b34]">
              Complete Showroom Catalog
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#102127] mt-1">
              Shop Interior &amp; Board Materials
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Showing {filteredProducts.length} of {PRODUCTS.length} items
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition active:scale-95 ${
                  active
                    ? "bg-[#102127] text-[#d4af5a] border-[#102127] shadow-md"
                    : "bg-white text-slate-700 border-slate-200 hover:border-[#1b3a44]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 py-14 text-center px-4">
            <PackageSearch className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <p className="font-bold text-[#102127]">No matching items found</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 px-5 py-2 rounded-full bg-[#102127] text-[#d4af5a] text-xs font-bold"
            >
              Show All Materials
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={handleAddToCart}
                onView={openModal}
              />
            ))}
          </div>
        )}
      </main>

      <MaterialCalculator onAddEstimate={handleAddEstimate} />

      <section
        id="why-us"
        className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-18"
      >
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b38b34]">
            Why Choose Us
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#102127] mt-1">
            Built for Homes &amp; Contractors in Chitwan
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: Layers,
              title: "Complete Range in One Stop",
              desc: "Boards, modular tiles, decorative cornice butta, P.O.P., wall putty & white cement all under one roof.",
            },
            {
              icon: MessageCircle,
              title: "Direct WhatsApp Ordering",
              desc: "No complicated checkout. Send your entire material list straight to owner Ashok Jaiswal for live pricing.",
            },
            {
              icon: BadgeCheck,
              title: "Wholesale & Retail Trust",
              desc: "Fair market pricing and fast dispatch across Belchowk, Narayangadh, Bharatpur, and nearby towns.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm"
            >
              <div className="w-11 h-11 rounded-xl bg-[#1b3a44] text-[#d4af5a] flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#102127]">
                {title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 px-3 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="flex-1 py-2.5 rounded-full bg-[#102127] text-[#d4af5a] text-xs font-bold inline-flex items-center justify-center gap-2 active:scale-95 transition"
        >
          <ShoppingBag className="w-4 h-4" />
          Order List ({totalCount})
        </button>
        <a
          href={`https://wa.me/${SHOP_CONFIG.primaryWhatsApp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-bold inline-flex items-center justify-center gap-2 active:scale-95 transition"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setSelectedProduct(null)}
            aria-label="Close modal"
            className="absolute inset-0 bg-[#0b181d]/75 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#102127]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-xs font-bold uppercase tracking-widest text-[#b38b34]">
              {selectedProduct.category}
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#102127] mt-1 pr-8">
              {selectedProduct.name}
            </h3>
            <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
              {selectedProduct.shortDesc}
            </p>

            <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
              {selectedProduct.specs.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <div className="col-span-2">
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  Size / Pack
                </label>
                <select
                  value={modalVariant}
                  onChange={(e) => setModalVariant(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-xs font-bold"
                >
                  {selectedProduct.variants.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  Qty ({selectedProduct.unitLabel})
                </label>
                <input
                  type="number"
                  min={1}
                  value={modalQty}
                  onChange={(e) =>
                    setModalQty(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-xs font-bold"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                handleAddToCart(selectedProduct, modalVariant, modalQty);
                setSelectedProduct(null);
                setCartOpen(true);
              }}
              className="mt-6 w-full py-3.5 rounded-full bg-[#102127] hover:bg-[#1b3a44] text-[#d4af5a] font-bold text-sm transition"
            >
              Add {modalQty} {selectedProduct.unitLabel} to Order List
            </button>
          </div>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={() => {
          setCart([]);
          showToast("Order list cleared");
        }}
      />

      {toastMsg && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-[#102127] text-[#d4af5a] border border-[#d4af5a]/40 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-2xl">
          {toastMsg}
        </div>
      )}
    </div>
  );
}