import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102127",
};

export const metadata: Metadata = {
  title: "ARK Decor Center | Narayangadh, Chitwan — Interior & Board Specialists",
  description:
    "Cement Board, Water Proof Board, Tiles Board, Gypsum Board, Carnis Butta, Wall Putty, P.O.P. & White Cement in Narayangadh, Chitwan. Order directly on WhatsApp.",
  openGraph: {
    title: "ARK Decor Center — Narayangadh, Chitwan",
    description:
      "Premium walls, ceilings & interior materials. Direct wholesale & retail orders via WhatsApp.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth overflow-x-hidden`}
    >
      <body className="font-sans antialiased bg-[#f7f5f0] text-[#102127] overflow-x-hidden selection:bg-[#d4af5a] selection:text-[#102127]">
        {children}
      </body>
    </html>
  );
}