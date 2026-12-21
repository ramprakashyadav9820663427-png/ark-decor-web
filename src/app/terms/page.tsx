import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SHOP_CONFIG } from "@/data/products";

export const metadata = {
  title: `Terms of Service | ${SHOP_CONFIG.businessName}`,
  description: `Terms of Service for ${SHOP_CONFIG.businessName}, ${SHOP_CONFIG.address}.`,
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#102127] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1b3a44] hover:text-[#d4af5a] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#102127]">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last updated: December 21, 2026
          </p>
        </div>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-bold text-base text-[#102127]">
            1. Pricing &amp; Quotations
          </h2>
          <p>
            Prices for building and interior decor materials may vary based on
            size, thickness, order volume (retail or wholesale), and market
            rates. Final pricing is confirmed directly by{" "}
            <strong>{SHOP_CONFIG.businessName}</strong> via WhatsApp, phone, or
            in-person at our showroom.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-bold text-base text-[#102127]">
            2. Orders &amp; Delivery
          </h2>
          <p>
            Submitting an inquiry list via WhatsApp does not constitute a
            binding purchase until stock, final price, and delivery terms are
            confirmed by our team. Delivery timelines depend on product
            availability and site location.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-bold text-base text-[#102127]">
            3. Material Estimates
          </h2>
          <p>
            Our room material calculator provides approximate estimates only.
            Final sheet and bag quantities should always be verified on site by
            your contractor or technician before ordering.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-bold text-base text-[#102127]">4. Contact</h2>
          <p>
            {SHOP_CONFIG.businessName} · {SHOP_CONFIG.address} · +977{" "}
            {SHOP_CONFIG.displayPhones[0]} · {SHOP_CONFIG.email}
          </p>
        </section>
      </div>
    </main>
  );
}