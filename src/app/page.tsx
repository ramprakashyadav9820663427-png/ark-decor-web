"use client";

import { useState, useMemo } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ShieldCheck,
  MapPin,
  Clock,
  Phone,
  Mail,
} from "lucide-react";
import Navbar, { type Lang } from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard, { type CatalogItem } from "@/components/ProductCard";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

const WHATSAPP_NUMBER = "9779804244395";

const CATALOG: CatalogItem[] = [
  {
    id: "cement-board",
    name: "Cement Board",
    nameNe: "सिमेन्ट बोर्ड",
    category: "Boards",
    categoryNe: "बोर्ड",
    image: "/images/cement-board.jpg",
    description: "Strong, weather-resistant fiber cement boards for walls and partitions.",
    descriptionNe: "भित्ता र पार्टिसनको लागि बलियो र मौसम प्रतिरोधी सिमेन्ट बोर्ड।",
    price: null,
    unit: "Sheet",
    unitNe: "सिट",
    badge: "Popular",
  },
  {
    id: "waterproof-board",
    name: "Waterproof Board",
    nameNe: "वाटरप्रुफ बोर्ड",
    category: "Boards",
    categoryNe: "बोर्ड",
    image: "/images/waterproof-board.jpg",
    description: "Moisture-resistant boards ideal for kitchens, bathrooms, and damp walls.",
    descriptionNe: "भान्सा, बाथरुम र ओसिलो भित्ताको लागि उपयुक्त वाटरप्रुफ बोर्ड।",
    price: null,
    unit: "Sheet",
    unitNe: "सिट",
    badge: "Moisture Safe",
  },
  {
    id: "tiles-board",
    name: "Tiles Board",
    nameNe: "टाइल्स बोर्ड",
    category: "Ceilings",
    categoryNe: "सिलिङ",
    image: "/images/tiles-board.jpg",
    description: "Clean modular ceiling tile boards for offices, showrooms, and homes.",
    descriptionNe: "अफिस, शोरुम र घरको लागि सफा सिलिङ टाइल्स बोर्ड।",
    price: null,
    unit: "Box / Piece",
    unitNe: "बक्स / पिस",
  },
  {
    id: "gypsum-board",
    name: "Gypsum Board",
    nameNe: "जिप्सम बोर्ड",
    category: "Ceilings",
    categoryNe: "सिलिङ",
    image: "/images/gypsum-board.jpg",
    description: "Smooth, lightweight gypsum sheets for modern false ceilings and walls.",
    descriptionNe: "आधुनिक फल्स सिलिङ र पार्टिसनको लागि चिल्लो जिप्सम बोर्ड।",
    price: null,
    unit: "Sheet",
    unitNe: "सिट",
    badge: "Best Seller",
  },
  {
    id: "cornice-butta",
    name: "Cornice Butta",
    nameNe: "कार्निस बुट्टा",
    category: "Decor",
    categoryNe: "डेकोर",
    image: "/images/carnis-butta.jpg",
    description: "Decorative ceiling cornice moldings and floral designs for luxury rooms.",
    descriptionNe: "आकर्षक सिलिङको लागि बुट्टादार कार्निस र डिजाइनहरू।",
    price: null,
    unit: "Piece",
    unitNe: "पिस",
  },
  {
    id: "wall-putty",
    name: "Wall Putty",
    nameNe: "वाल पुट्टी",
    category: "Wall Finish",
    categoryNe: "वाल फिनिस",
    image: "/images/wall-putty.jpg",
    description: "Smooth interior and exterior putty for a flawless paint-ready surface.",
    descriptionNe: "रंगरोगन अघि भित्ता चिल्लो बनाउने उत्कृष्ट वाल पुट्टी।",
    price: null,
    unit: "Bag",
    unitNe: "बोरा",
  },
  {
    id: "pop",
    name: "P.O.P. (Plaster of Paris)",
    nameNe: "पी.ओ.पी. (Plaster of Paris)",
    category: "Decor",
    categoryNe: "डेकोर",
    image: "/images/pop.jpg",
    description: "Fine Plaster of Paris for crisp ceiling moldings and smooth detailing.",
    descriptionNe: "सिलिङ डिजाइन र फिनिसिङको लागि गुणस्तरीय पी.ओ.पी.।",
    price: null,
    unit: "Bag",
    unitNe: "बोरा",
  },
  {
    id: "white-cement",
    name: "White Cement",
    nameNe: "ह्वाइट सिमेन्ट",
    category: "Wall Finish",
    categoryNe: "वाल फिनिस",
    image: "/images/white-cement.jpg",
    description: "Bright white cement for tile joints, base coats, and smooth finishes.",
    descriptionNe: "टाइल जोइन्ट, बेस कोट र चिल्लो फिनिसिङको लागि ह्वाइट सिमेन्ट।",
    price: null,
    unit: "Bag",
    unitNe: "बोरा",
  },
];

interface CartEntry {
  product: CatalogItem;
  qty: number;
}

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const isNe = lang === "ne";

  const categories = ["All", "Boards", "Ceilings", "Decor", "Wall Finish"];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG.filter((item) => {
      const catOk = selectedCategory === "All" || item.category === selectedCategory;
      const searchOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.nameNe.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [searchQuery, selectedCategory]);

  const totalCount = cart.reduce((sum, entry) => sum + entry.qty, 0);

  const handleAddToCart = (product: CatalogItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.product.id === product.id);
      if (existing) {
        return prev.map((e) =>
          e.product.id === product.id ? { ...e, qty: e.qty + 1 } : e
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.product.id === id ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((e) => e.product.id !== id));
  };

  const sendWhatsAppOrder = () => {
    if (cart.length === 0) return;
    const lines = cart.map(
      (e, idx) => `${idx + 1}. ${e.product.name} — Qty: ${e.qty} (${e.product.unit})`
    );
    const text = encodeURIComponent(
      `Hello ARK Decor Center,\nI would like to order / check rates for:\n\n${lines.join(
        "\n"
      )}\n\nPlease share today's rates & delivery details.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F6F5F1] text-[#111A1E] flex flex-col">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "ne" : "en"))}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1 w-full">
        <Hero lang={lang} />

        {/* All 8 Products Section */}
        <section id="products" className="max-w-7xl mx-auto px-4 py-10 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B16]">
                {isNe ? "हाम्रा सामग्रीहरू" : "Our Catalog"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111A1E] mt-1">
                {isNe ? "सबै ८ प्रोडक्टहरू" : "All 8 Products"}
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#111A1E] text-[#F3D98B] shadow-sm"
                      : "bg-white text-stone-700 border border-stone-200 hover:border-[#C9A227]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl bg-white border border-stone-200 p-10 text-center text-stone-600">
              {isNe
                ? "कुनै प्रोडक्ट भेटिएन। अर्को नाम खोज्नुहोस्।"
                : "No products found. Try another search term."}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        {/* About & Contact Strip */}
        <section
          id="about"
          className="bg-[#111A1E] text-stone-100 border-y border-[#D4AF37]/25"
        >
          <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16 grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                {isNe ? "हाम्रो बारेमा" : "About ARK Decor Center"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {isNe
                  ? "नारायणगढ, चितवनको भरपर्दो इन्टेरियर र बोर्ड सप्लायर"
                  : "Narayangadh's Trusted Interior & Board Supplier"}
              </h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                {isNe
                  ? "प्रोप्राइटर अशोक जैसवालको नेतृत्वमा ARK Decor Center ले घर, अफिस र कमर्सियल प्रोजेक्टहरूको लागि गुणस्तरीय सिमेन्ट बोर्ड, वाटरप्रुफ बोर्ड, जिप्सम बोर्ड, कार्निस बुट्टा, वाल पुट्टी, P.O.P. र ह्वाइट सिमेन्ट उपलब्ध गराउँदै आएको छ।"
                  : "Led by Proprietor Ashok Jaiswal, ARK Decor Center supplies genuine interior ceiling and wall finishing materials across Narayangadh and Chitwan — with transparent WhatsApp quotes and reliable stock."}
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                {isNe ? "प्रत्यक्ष पसल र थोक दर" : "Direct Showroom • Wholesale & Retail"}
              </div>
            </div>

            <div
              id="contact"
              className="rounded-2xl bg-[#18242A] border border-[#D4AF37]/30 p-5 sm:p-6 space-y-3.5 text-sm"
            >
              <h3 className="text-lg font-bold text-[#F3D98B]">
                {isNe ? "सम्पर्क र खुल्ने समय" : "Contact & Opening Hours"}
              </h3>
              <div className="flex items-start gap-3 text-stone-200">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  Sangam Road, Belchowk, Narayangadh, Chitwan, Nepal (Opposite Hamro Bakery / Masjid Galli)
                </span>
              </div>
              <div className="flex items-center gap-3 text-[#E8C96B] font-medium">
                <Clock className="w-4 h-4 shrink-0" />
                <span>
                  {isNe ? "बिहान ८:०० – बेलुका ७:०० (दैनिक)" : "Open Daily: 8:00 AM – 7:00 PM"}
                </span>
              </div>
              <div className="flex items-start gap-3 text-stone-200">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  <a href="tel:+9779804244395" className="hover:text-[#F3D98B] font-medium">
                    +977 9804244395
                  </a>
                  <span>•</span>
                  <a href="tel:+9779855040444" className="hover:text-[#F3D98B] font-medium">
                    +977 9855040444
                  </a>
                  <span>•</span>
                  <a href="tel:056596904" className="hover:text-[#F3D98B] font-medium">
                    056-596904
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 text-stone-200">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href="mailto:arkdecorcenter395@gmail.com"
                  className="hover:text-[#F3D98B] break-all"
                >
                  arkdecorcenter395@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingContact />

      {/* Slide-Over Order List Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setCartOpen(false)}
          />
          <aside className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
            <div className="p-4 bg-[#111A1E] text-white flex items-center justify-between border-b border-[#D4AF37]/30">
              <div>
                <h3 className="text-base font-bold text-[#F3D98B]">
                  {isNe ? "मेरो अर्डर लिस्ट" : "Your Order List"}
                </h3>
                <p className="text-[11px] text-stone-300">
                  {totalCount} {isNe ? "सामान" : "item(s)"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-stone-500 text-sm">
                  {isNe
                    ? "अर्डर लिस्ट खाली छ। प्रोडक्ट छान्नुहोस्।"
                    : "Your order list is empty. Add products to request a WhatsApp quote."}
                </div>
              ) : (
                cart.map((entry) => (
                  <div
                    key={entry.product.id}
                    className="flex items-center gap-3 p-3 rounded-xl border border-stone-200 bg-stone-50"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#111A1E] truncate">
                        {isNe ? entry.product.nameNe : entry.product.name}
                      </p>
                      <p className="text-xs text-stone-500">
                        {isNe ? entry.product.unitNe : entry.product.unit}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQty(entry.product.id, -1)}
                        className="w-7 h-7 rounded-lg bg-white border border-stone-300 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(entry.product.id, 1)}
                        className="w-7 h-7 rounded-lg bg-white border border-stone-300 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(entry.product.id)}
                        className="w-7 h-7 rounded-lg text-red-600 hover:bg-red-50 flex items-center justify-center ml-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 border-t border-stone-200 bg-stone-50">
              <button
                type="button"
                disabled={cart.length === 0}
                onClick={sendWhatsAppOrder}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-stone-300 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                {isNe ? "WhatsApp मा अर्डर पठाउनुहोस्" : "Send Order on WhatsApp"}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}