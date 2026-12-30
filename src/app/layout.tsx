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
    "trading course for beginners","best trading course online","learn trading online","financial markets course",
    "stock market trading course","crypto trading course for beginners","cryptocurrency trading course","forex trading course for beginners",
    "forex trading classes online","technical analysis course","price action trading course","candlestick patterns course",
    "trading psychology course","risk management trading course","trading course with live classes","online trading mentorship",
    "trading academy","professional trading course","beginner to advanced trading course","stock indices trading course",
    "TradingView course for beginners","ORB strategy course","opening range breakout strategy course","breakout and retest trading course",
    "learn candlestick charts","how to read trading charts course","paper trading practice course","trading journal course",
    "trading course for students","affordable trading course","crypto and forex trading course","learn crypto trading step by step",
    "learn forex trading step by step","best trading mentor for beginners","trading course without real money","safe trading education",
    "trading strategy course","market structure trading course","RSI and EMA trading strategy","day trading basics course",
    "swing trading course beginners","financial literacy and trading course","online trading classes for beginners","join trading course",
    "enroll in trading course","buy trading course online","trading coaching program","personal trading plan course",
    "capital preservation trading course","trading workshop online","backtesting trading strategies course","cryptocurrency market fundamentals course",
    "Eliza Academy trading course","trading education program","trading course fees in Pakistan","trading course price Pakistan","crypto trading course PKR","forex trading course Pakistan","stock trading course Pakistan","TradingView course Pakistan","MetaTrader 5 training","trading classes schedule","beginner to advanced trading program","3 level trading course","trading course in Karachi","trading course in Lahore","trading course in Islamabad","trading course in Rawalpindi","trading course in Faisalabad","trading course in Multan","trading course in Peshawar","trading course in Quetta","trading course in Sialkot","trading course in Gujranwala","online trading course Pakistan","trading classes Pakistan","learn trading Karachi","learn trading Lahore","learn trading Islamabad","forex course Karachi","crypto course Lahore","stock trading course Pakistan online","trading academy Pakistan","trading institute Pakistan"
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
