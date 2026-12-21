import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SHOP_CONFIG } from "@/data/products";

export const metadata = {
  title: `Privacy Policy | ${SHOP_CONFIG.businessName}`,
  description: `Privacy Policy for ${SHOP_CONFIG.businessName}, ${SHOP_CONFIG.address}.`,
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last updated: December 21, 2026
          </p>
        </div>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-bold text-base text-[#102127]">1. Who We Are</h2>
          <p>
            This website is operated by{" "}
            <strong>{SHOP_CONFIG.businessName}</strong> (Proprietor:{" "}
            {SHOP_CONFIG.proprietor}), located at {SHOP_CONFIG.address}.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-bold text-base text-[#102127]">
            2. Information We Collect
          </h2>
          <p>
            When you place an order inquiry or quote request via our website or
            WhatsApp, you voluntarily share details such as your name, phone
            number, delivery area, and selected building materials. Your order
            list is saved locally in your own browser storage for convenience
            and is not sold to third parties.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-bold text-base text-[#102127]">
            3. How We Use Your Information
          </h2>
          <p>
            We use your contact and order details solely to respond to price
            inquiries, confirm stock availability, coordinate site delivery in
            Chitwan and surrounding areas, and provide customer support.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-bold text-base text-[#102127]">
            4. WhatsApp Communication
          </h2>
          <p>
            Order buttons on this website redirect you to WhatsApp to message
            our business numbers directly. Conversations on WhatsApp are also
            subject to WhatsApp&apos;s privacy policy.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-bold text-base text-[#102127]">5. Contact Us</h2>
          <p>
            For any privacy questions or data removal requests, contact us at:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Business:</strong> {SHOP_CONFIG.businessName}
            </li>
            <li>
              <strong>Address:</strong> {SHOP_CONFIG.address}
            </li>
            <li>
              <strong>Phone / WhatsApp:</strong> +977{" "}
              {SHOP_CONFIG.displayPhones[0]}, +977{" "}
              {SHOP_CONFIG.displayPhones[1]}
            </li>
            <li>
              <strong>Landline:</strong> {SHOP_CONFIG.landline}
            </li>
            <li>
              <strong>Email:</strong> {SHOP_CONFIG.email}
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}