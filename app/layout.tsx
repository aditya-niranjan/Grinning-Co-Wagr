import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wagr — Swipe Right on Your Soulmutt",
  description:
    "Tinder, reimagined for shelter-dog adoption. Swipe, match, and meet your perfect rescue pup. 12,000+ dogs matched with loving families.",
  openGraph: {
    title: "Wagr — Swipe Right on Your Soulmutt",
    description:
      "Tinder, reimagined for shelter-dog adoption. Swipe, match, and meet your perfect rescue pup.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
