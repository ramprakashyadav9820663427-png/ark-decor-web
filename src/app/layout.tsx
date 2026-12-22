import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ARK Decor Center | Narayangadh, Chitwan — Boards, Gypsum & Wall Materials",
  description:
    "Wholesale & retail showroom in Sangam Road, Belchowk, Narayangadh, Chitwan for Cement Board, Waterproof Board, Tiles Board, Gypsum Board, Cornice Butta, Wall Putty, P.O.P., and White Cement. Proprietor: Ashok Jaiswal.",
  keywords: [
    "ARK Decor Center",
    "Narayangadh",
    "Bharatpur",
    "Chitwan",
    "Gypsum Board Nepal",
    "Cement Board",
    "Waterproof Board",
    "Cornice Butta",
    "Wall Putty",
    "POP",
    "White Cement",
  ],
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
      <body className="antialiased bg-[#F6F5F1] text-[#111A1E] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}