import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MessageCircle, Clock, MapPin } from "lucide-react";
import { PRODUCTS, SHOP_CONFIG } from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const waText = [
    `Namaste ${SHOP_CONFIG.businessName}!`,
    `I want to check rate / order: *${product.name}* (${product.nameNe})`,
    `Photo: ${SHOP_CONFIG.websiteUrl}${product.image}`,
  ].join("\n");

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#102127] pb-16">
      <div className="bg-[#102127] text-white py-4 px-4 sm:px-6 lg:px-8 border-b border-[#d4af5a]/25">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#d4af5a] hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            All Products / सबै सामान
          </Link>
          <span className="text-xs text-white/70 hidden sm:inline">
            {SHOP_CONFIG.businessName} · Belchowk, Narayangadh
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden grid lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] bg-[#1b3a44]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
              className="object-cover"
            />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#102127]/90 text-[#d4af5a] text-xs font-bold uppercase tracking-wider">
              {product.badge} · {product.badgeNe}
            </span>
          </div>

          <div className="p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#b38b34]">
                {product.category}
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#102127] mt-1">
                {product.name}
              </h1>
              <p className="text-base font-semibold text-[#1b3a44] mt-0.5">
                {product.nameNe}
              </p>

              <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                {product.shortDesc}
              </p>
              <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                {product.shortDescNe}
              </p>

              <div className="mt-5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Available Sizes / उपलब्ध साइज
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <span
                      key={v}
                      className="px-3 py-1.5 rounded-full bg-[#f7f5f0] border border-slate-200 text-xs font-bold text-[#102127]"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-6 space-y-2 text-sm text-slate-700">
                {product.specs.map((spec, i) => (
                  <li key={spec} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {spec} <span className="text-slate-400">·</span>{" "}
                      <span className="text-slate-500">{product.specsNe[i]}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#1b3a44] bg-[#1b3a44]/10 px-3 py-1 rounded-md">
                  {product.price ?? "Rate on WhatsApp"}
                </span>
                <span className="text-xs font-semibold text-emerald-700">
                  In Stock · Wholesale &amp; Retail
                </span>
              </div>

              <a
                href={`https://wa.me/${SHOP_CONFIG.primaryWhatsApp}?text=${encodeURIComponent(waText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition"
              >
                <MessageCircle className="w-4.5 h-4.5" />
                Order / Ask Rate on WhatsApp (+977 {SHOP_CONFIG.displayPhones[0]})
              </a>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#b38b34]" />
                  Open: {SHOP_CONFIG.openingHours}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#b38b34]" />
                  Belchowk, Narayangadh
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-[#102127] mb-5">
            More Products / अन्य सामानहरू
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition group"
              >
                <div className="relative aspect-[4/3] bg-[#1b3a44]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-3">
                  <div className="font-serif font-bold text-sm text-[#102127]">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-slate-500">{item.nameNe}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}