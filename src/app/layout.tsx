import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arkdecorcenter.shop"),
  title: {
    default: "ARK Decor Center | Narayangadh, Chitwan - Gypsum, Panels & Paints",
    template: "%s | ARK Decor Center",
  },
  description:
    "Wholesale & retail interior materials with full installation service in Sangam Road, Belchowk, Bharatpur-3, Narayangadh, Chitwan. Gypsum Board, Waterproof Board, Ceiling Tiles, PVC & WPC Panels, Jasmine Paints, Cornice Butta & Hardware.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.arkdecorcenter.shop",
    siteName: "ARK Decor Center",
    title: "ARK Decor Center - Gypsum, Wall Panels, Paints & Installation",
    description:
      "Supply + Installation in Narayangadh, Chitwan. Browse 30 real products, use the Smart Material Calculator, and request wholesale rates on WhatsApp.",
    images: [
      {
        url: "/images/ark-banner.jpg",
        width: 1200,
        height: 630,
        alt: "ARK Decor Center Narayangadh Chitwan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ARK Decor Center | Narayangadh, Chitwan",
    description:
      "Gypsum boards, ceiling tiles, PVC & WPC panels, Jasmine Paints & full installation service in Chitwan.",
    images: ["/images/ark-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${notoDevanagari.variable}`}
    >
      <body className="antialiased bg-[#F6F5F1] text-[#0E161A]">
        {children}
      </body>
    </html>
  );
}