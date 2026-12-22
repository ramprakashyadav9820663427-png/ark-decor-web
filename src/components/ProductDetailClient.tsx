"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  CheckCircle2,
  Clock,
  MapPin,
  ArrowRight,
} from "lucide-react";
import Navbar, { type Lang } from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

const WHATSAPP_NUMBER = "9779804244395";

export interface DetailedProduct {
  id: string;
  name: string;
  nameNe: string;
  category: string;
  categoryNe: string;
  image: string;
  description: string;
  descriptionNe: string;
  unit: string;
  unitNe: string;
  badge?: string;
  highlights: string[];
  highlightsNe: string[];
}

export const ALL_PRODUCTS: DetailedProduct[] = [
  {
    id: "cement-board",
    name: "Cement Board",
    nameNe: "सिमेन्ट बोर्ड",
    category: "Boards",
    categoryNe: "बोर्ड",
    image: "/images/cement-board.jpg",
    description: "Strong, weather-resistant fiber cement boards for walls, exterior cladding, and partitions.",
    descriptionNe: "भित्ता, बाहिरी क्ल्याडिङ र पार्टिसनको लागि बलियो र मौसम प्रतिरोधी सिमेन्ट बोर्ड।",
    unit: "Sheet",
    unitNe: "सिट",
    badge: "Popular",
    highlights: ["Water & weather resistant", "Strong load-bearing sheet", "Ideal for partitions & walls"],
    highlightsNe: ["पानी र मौसम प्रतिरोधी", "बलियो र टिकाउ सिट", "पार्टिसन र भित्ताको लागि उपयुक्त"],
  },
  {
    id: "waterproof-board",
    name: "Waterproof Board",
    nameNe: "वाटरप्रुफ बोर्ड",
    category: "Boards",
    categoryNe: "बोर्ड",
    image: "/images/waterproof-board.jpg",
    description: "Moisture-resistant boards engineered for kitchens, bathrooms, and damp interior walls.",
    descriptionNe: "भान्सा, बाथरुम र ओसिलो भित्री भित्ताको लागि विशेष वाटरप्रुफ बोर्ड।",
    unit: "Sheet",
    unitNe: "सिट",
    badge: "Moisture Safe",
    highlights: ["High dampness protection", "Prevents swelling & warping", "Best for kitchens & bathrooms"],
    highlightsNe: ["ओसिलोपनबाट उच्च सुरक्षा", "फुल्ने र बाङ्गो हुने समस्या नहुने", "भान्सा र बाथरुमको लागि उत्कृष्ट"],
  },
  {
    id: "tiles-board",
    name: "Tiles Board",
    nameNe: "टाइल्स बोर्ड",
    category: "Ceilings",
    categoryNe: "सिलिङ",
    image: "/images/tiles-board.jpg",
    description: "Clean modular ceiling tile boards designed for offices, showrooms, shops, and modern homes.",
    descriptionNe: "अफिस, शोरुम, पसल र आधुनिक घरको लागि सफा मोड्युलर सिलिङ टाइल्स बोर्ड।",
    unit: "Box / Piece",
    unitNe: "बक्स / पिस",
    highlights: ["Neat grid-ceiling look", "Easy installation & maintenance", "Ideal for commercial spaces"],
    highlightsNe: ["सफा ग्रिड सिलिङ लुक", "जडान र मर्मत गर्न सजिलो", "अफिस र शोरुमको लागि उपयुक्त"],
  },
  {
    id: "gypsum-board",
    name: "Gypsum Board",
    nameNe: "जिप्सम बोर्ड",
    category: "Ceilings",
    categoryNe: "सिलिङ",
    image: "/images/gypsum-board.jpg",
    description: "Smooth, lightweight gypsum sheets perfect for false ceilings, LED coves, and clean partitions.",
    descriptionNe: "फल्स सिलिङ, LED लाइट डिजाइन र सफा पार्टिसनको लागि चिल्लो र हलुका जिप्सम बोर्ड।",
    unit: "Sheet",
    unitNe: "सिट",
    badge: "Best Seller",
    highlights: ["Ultra-smooth paintable surface", "Lightweight false ceiling sheets", "Great for modern lighting designs"],
    highlightsNe: ["रंगरोगन गर्न मिल्ने चिल्लो सतह", "हलुका फल्स सिलिङ सिट", "आधुनिक लाइटिङ डिजाइनको लागि उपयुक्त"],
  },
  {
    id: "cornice-butta",
    name: "Cornice Butta",
    nameNe: "कार्निस बुट्टा",
    category: "Decor",
    categoryNe: "डेकोर",
    image: "/images/carnis-butta.jpg",
    description: "Decorative ceiling cornice moldings and floral designs that elevate living rooms and halls.",
    descriptionNe: "बैठक कोठा र हललाई आकर्षक बनाउने बुट्टादार सिलिङ कार्निस मोल्डिङ र डिजाइनहरू।",
    unit: "Piece",
    unitNe: "पिस",
    highlights: ["Crisp decorative moldings", "Multiple classic & modern patterns", "Enhances ceiling-wall joints"],
    highlightsNe: ["सफा र आकर्षक बुट्टादार डिजाइन", "क्लासिक र आधुनिक विभिन्न प्याटर्न", "सिलिङ र भित्ताको जोइन्टलाई सुन्दर बनाउने"],
  },
  {
    id: "wall-putty",
    name: "Wall Putty",
    nameNe: "वाल पुट्टी",
    category: "Wall Finish",
    categoryNe: "वाल फिनिस",
    image: "/images/wall-putty.jpg",
    description: "Smooth interior and exterior wall putty formulated for a durable, paint-ready finish.",
    descriptionNe: "टिकाउ र चिल्लो पेन्ट फिनिसको लागि भित्री तथा बाहिरी वाल पुट्टी।",
    unit: "Bag",
    unitNe: "बोरा",
    highlights: ["Smooth base before painting", "Strong wall adhesion", "Reduces paint consumption"],
    highlightsNe: ["पेन्ट अघि चिल्लो बेस", "भित्तामा बलियो पकड", "पेन्टको खपत घटाउने"],
  },
  {
    id: "pop",
    name: "P.O.P. (Plaster of Paris)",
    nameNe: "पी.ओ.पी. (Plaster of Paris)",
    category: "Decor",
    categoryNe: "डेकोर",
    image: "/images/pop.jpg",
    description: "Fine-grade Plaster of Paris for crisp ceiling moldings, false ceilings, and smooth wall detailing.",
    descriptionNe: "सिलिङ मोल्डिङ, फल्स सिलिङ र चिल्लो फिनिसिङको लागि गुणस्तरीय पी.ओ.पी.।",
    unit: "Bag",
    unitNe: "बोरा",
    highlights: ["Fine smooth finish", "Ideal for ceiling moldings", "Quick & clean workability"],
    highlightsNe: ["चिल्लो र सफा फिनिसिङ", "सिलिङ मोल्डिङको लागि उपयुक्त", "काम गर्न सजिलो र छिटो सेट हुने"],
  },
  {
    id: "white-cement",
    name: "White Cement",
    nameNe: "ह्वाइट सिमेन्ट",
    category: "Wall Finish",
    categoryNe: "वाल फिनिस",
    image: "/images/white-cement.jpg",
    description: "Bright white cement for tile joints, base coats, and clean decorative finishing.",
    descriptionNe: "टाइल जोइन्ट, बेस कोट र सफा डेकोरेटिभ फिनिसिङको लागि उज्यालो ह्वाइट सिमेन्ट।",
    unit: "Bag",
    unitNe: "बोरा",
    highlights: ["Bright uniform white tone", "Strong tile joint filling", "Smooth decorative base coat"],
    highlightsNe: ["उज्यालो र एकनास सेतो रङ", "टाइल जोइन्टको लागि बलियो", "चिल्लो बेस कोटको लागि उपयुक्त"],
  },
];

export default function ProductDetailClient({ product }: { product: DetailedProduct }) {
  const [lang, setLang] = useState<Lang>("en");
  const [searchQuery, setSearchQuery] = useState("");
  const isNe = lang === "ne";

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello ARK Decor Center, please share today's rate and stock availability for ${product.name} (${product.unit}).`
  )}`;

  const related = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F6F5F1] text-[#111A1E] flex flex-col">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "ne" : "en"))}
        cartCount={0}
        onOpenCart={() => {
          window.location.href = "/#products";
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:py-12">
        {/* Back Link */}
        <Link
          href="/#products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#111A1E] hover:text-[#9A7B16] mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          {isNe ? "सबै प्रोडक्टमा फर्कनुहोस्" : "Back to All Products"}
        </Link>

        {/* Product Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 bg-white rounded-3xl border border-stone-200 p-5 sm:p-8 shadow-sm">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#111A1E] border border-stone-200">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={85}
                className="object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#111A1E]/90 text-[#F3D98B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/45">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B16]">
                {isNe ? product.categoryNe : product.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold text-[#111A1E] mt-1">
                {isNe ? product.nameNe : product.name}
              </h1>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed mt-3">
                {isNe ? product.descriptionNe : product.description}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F6F5F1] border border-stone-200 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                {isNe ? "मुख्य विशेषताहरू" : "Key Highlights"}
              </p>
              <ul className="space-y-2">
                {(isNe ? product.highlightsNe : product.highlights).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-[#111A1E]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-sm text-stone-600 space-y-1">
              <p>
                <strong>{isNe ? "युनिट:" : "Unit:"}</strong>{" "}
                {isNe ? product.unitNe : product.unit}
              </p>
              <p className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#9A7B16]" />
                {isNe ? "खुल्ने समय: बिहान ८:०० – बेलुका ७:००" : "Open Daily: 8:00 AM – 7:00 PM"}
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#9A7B16]" />
                Sangam Road, Belchowk, Narayangadh, Chitwan
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[200px] py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md transition"
              >
                <MessageCircle className="w-4 h-4" />
                {isNe ? "WhatsApp मा रेट बुझ्नुहोस्" : "Get Today's Rate on WhatsApp"}
              </a>
              <a
                href="tel:+9779804244395"
                className="py-3 px-5 rounded-xl bg-[#111A1E] hover:bg-[#1E2E35] text-[#F3D98B] font-bold text-sm inline-flex items-center justify-center gap-2 transition"
              >
                <Phone className="w-4 h-4" />
                +977 9804244395
              </a>
            </div>
            <p className="text-xs text-stone-500">
              {isNe ? "अन्य नम्बर:" : "Other numbers:"}{" "}
              <a href="tel:+9779855040444" className="underline hover:text-[#9A7B16]">
                +977 9855040444
              </a>{" "}
              •{" "}
              <a href="tel:056596904" className="underline hover:text-[#9A7B16]">
                056-596904
              </a>
            </p>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-14">
          <h2 className="text-xl sm:text-2xl font-bold text-[#111A1E] mb-6">
            {isNe ? "अन्य प्रोडक्टहरू" : "More Products"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="group rounded-2xl bg-white border border-stone-200 hover:border-[#C9A227] overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-[#111A1E] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#9A7B16]">
                      {isNe ? item.categoryNe : item.category}
                    </p>
                    <p className="text-sm font-bold text-[#111A1E]">
                      {isNe ? item.nameNe : item.name}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#9A7B16]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <FloatingContact />
    </div>
  );
}