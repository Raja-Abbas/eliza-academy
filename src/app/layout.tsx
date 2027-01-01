import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: "%s | Eliza Academy" },
  description: SITE.description,
  keywords: [
    "trading course for beginners",
    "trading course Pakistan",
    "online trading course Pakistan",
    "crypto trading course Pakistan",
    "forex trading course Pakistan",
    "stock indices trading course",
    "technical analysis course",
    "TradingView course for beginners",
    "price action trading course",
    "candlestick patterns course",
    "risk management trading course",
    "trading psychology course",
    "forex and gold trading course",
    "beginner to advanced trading course",
    "trading course fees in Pakistan",
    "trading classes Pakistan",
    "trading academy Pakistan",
    "financial markets course",
    "online trading classes for beginners",
    "MetaTrader 5 training Pakistan",
    "crypto and forex trading course",
    "trading course in Karachi",
    "trading course in Lahore",
    "trading course in Islamabad",
    "trading course in Rawalpindi",
    "learn trading online Pakistan",
    "Eliza Academy trading course",
    "safe trading education",
    "paper trading practice course",
    "trading mentorship online"
  ],
  alternates: { canonical: "/" },

  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  category: "education",
  verification: {
    google: "63Sl9ZgPb0sqPgw74dph6U8MaWrYhhuG6ZG_YjTmpjs",
  },
  icons: {
    icon: "/logo.jpeg",
    shortcut: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
  openGraph: { title: SITE.title, description: SITE.description, url: SITE.url, siteName: SITE.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${space.variable}`}>
      <body className="antialiased bg-[#070b14] text-slate-100">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PSB7BC78"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="gtm" strategy="beforeInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PSB7BC78');`}</Script>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-ZMZ0MH3GNW" strategy="beforeInteractive" />
        <Script id="ga4" strategy="beforeInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-ZMZ0MH3GNW');
        `}</Script>
        {children}
      </body>
    </html>
  );
}
