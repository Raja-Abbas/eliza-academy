import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s | Eliza Academy",
  },
  description: SITE.description,
  keywords: [
    "trading course", "financial markets course", "cryptocurrency trading education", "forex basics",
    "stock indices trading", "technical analysis course", "risk management trading", "trading psychology",
    "candlestick charts", "TradingView course", "ORB strategy", "opening range breakout", "Eliza Academy",
    "trading education Pakistan", "learn trading online", "paper trading course",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="antialiased bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
