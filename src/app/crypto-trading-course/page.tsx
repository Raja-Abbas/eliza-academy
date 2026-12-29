import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Crypto Trading Course in Pakistan | Binance & Chart Basics",
  description: "Learn crypto trading in Pakistan with Eliza Academy. Understand cryptocurrency markets, candlesticks, support/resistance, risk management and trading psychology. Online classes, PKR fees, WhatsApp enrollment.",
  alternates: { canonical: "/crypto-trading-course/" },
  keywords: ["crypto trading course in Pakistan","cryptocurrency trading course","Binance trading course Pakistan","learn crypto trading Pakistan","crypto trading classes Karachi Lahore Islamabad","bitcoin trading basics course","crypto technical analysis course"],
};

const base = "https://eliza-academy.netlify.app";

export default function Page() {
  const faqs = [
    { q: "Is this crypto trading course for beginners in Pakistan?", a: "Yes. We start from market basics and chart reading, then move to analysis, risk management, and strategy practice." },
    { q: "Do I need to invest real money during the course?", a: "No. You do not need to trade with real money. We use educational demonstrations and demo/paper practice." },
    { q: "Will you teach Binance?", a: "We cover cryptocurrency market education and platform demonstrations including Binance for learning purposes." },
    { q: "Can I join from Karachi, Lahore, Islamabad or other cities?", a: "Yes. The course is available for students across Pakistan through online classes and WhatsApp enrollment support." },
  ];
  return <LandingPage
    eyebrow="Crypto trading course - available across Pakistan"
    title="Learn crypto trading with" highlight="structure and discipline"
    description="Understand how cryptocurrency markets work, read charts, manage risk, and build a trading plan. A practical educational programme for students across Pakistan ? no profit guarantees, no hype."
    image="https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=1600&q=80"
    imageAlt="Cryptocurrency trading charts on screen"
    stats={[{value:"4-16",label:"Weeks (by plan)"},{value:"Live",label:"Chart practice"},{value:"PKR",label:"Affordable fees"}]}
    points={[
      {title:"Crypto market basics", text:"Learn how crypto markets work, key terminology, market participants, and how to read price movement responsibly."},
      {title:"Charts & analysis", text:"Use TradingView to understand candlesticks, support/resistance, trends, RSI/EMA and market structure."},
      {title:"Risk before returns", text:"Learn position sizing, stop-loss planning, journaling, and trading psychology before risking capital."},
    ]}
    modulesTitle="Crypto trading course coverage"
    modules={[
      "Cryptocurrency market fundamentals and terminology",
      "Candlestick charts, support/resistance and trend reading",
      "TradingView chart analysis for crypto",
      "EMA, RSI, volume and market structure",
      "Breakouts, retests and ORB strategy basics",
      "Risk management, stop-loss and position sizing",
      "Trading psychology and discipline",
      "Trading journal and personal trading plan",
    ]}
    forWho={["Beginners who want to understand crypto trading safely","Students in Pakistan looking for online crypto classes","People confused by random YouTube strategies","Traders who want better risk management","Anyone who wants a structured crypto learning path"]}
    faqs={faqs}
    ctaTitle="Start your crypto trading education"
    ctaText="Message us on WhatsApp to get the fee, schedule, and the right level for your experience."
    jsonLd={[
      {"@context":"https://schema.org","@type":"Course","name":"Crypto Trading Course in Pakistan","description":"Cryptocurrency trading education covering charts, risk management and strategy.","provider":{"@type":"Organization","name":SITE.name,"url":SITE.url},"url":base+"/crypto-trading-course/","inLanguage":"en","areaServed":"Pakistan"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":base+"/"},{"@type":"ListItem","position":2,"name":"Crypto Trading Course","item":base+"/crypto-trading-course/"}]}
    ]}
  />;
}
