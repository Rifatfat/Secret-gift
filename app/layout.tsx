import type { Metadata, Viewport } from "next";
import { Playfair_Display, Caveat, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwritten",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Secret Gift — Cinematic Digital Gifting Experience",
  description: "An immersive, dreamy digital gifting platform for Gen Z & LDR couples. Send beautiful handcrafted scrapbooks, digital bouquets, polaroids, music, and secrets that unfold like a romantic film.",
  keywords: ["secret gift", "romantic gift", "gifting platform", "ldr gifts", "digital scrapbook", "digital bouquet"],
  authors: [{ name: "Secret Gift Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#1F1A1D] text-[#FFF9F6] selection:bg-[#F7D6E0] selection:text-[#1F1A1D]">
        {children}
      </body>
    </html>
  );
}

