import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Forex Trading Course in Pakistan | MT5 & Technical Analysis",
  description: "Learn Forex trading in Pakistan with Eliza Academy. Master chart reading, candlesticks, market structure, risk management and MT5 demo practice. Online classes for beginners to advanced.",
  alternates: { canonical: "/forex-trading-course/" },
  keywords: ["forex trading course in Pakistan","learn forex trading Pakistan","forex classes online Pakistan","MT5 trading course","forex technical analysis course","forex course Karachi Lahore Islamabad","beginner forex trading course"],
};

const base = "https://eliza-academy.netlify.app";

export default function Page() {
  const faqs = [
    { q: "Is this Forex course suitable for beginners?", a: "Yes. Level 1 covers Forex and financial market basics, terminology, charts, and safe practice foundations." },
    { q: "Do you teach MetaTrader 5 (MT5)?", a: "Yes. Students learn MT5 for market analysis and demo trading practice as part of the practical tools training." },
    { q: "Can I learn Forex trading online from anywhere in Pakistan?", a: "Yes. Students can join from all over Pakistan through online sessions and WhatsApp enrollment support." },
    { q: "Is there any guarantee of profit?", a: "No. This is an educational programme only. Trading involves risk and no profits or returns are guaranteed." },
  ];
  return <LandingPage
    eyebrow="Forex trading course - online across Pakistan"
    title="Learn Forex trading the" highlight="right way"
    description="Build a strong Forex foundation with chart reading, technical analysis, MT5 demo practice, and risk management. Designed for beginners and improving traders across Pakistan."
    image="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1600&q=80"
    imageAlt="Forex and financial market charts"
    stats={[{value:"MT5",label:"Demo practice"},{value:"3",label:"Skill levels"},{value:"90m",label:"Class sessions"}]}
    points={[
      {title:"Forex fundamentals", text:"Understand currency markets, sessions, pairs, pips, spreads, leverage risks, and trading terminology."},
      {title:"Technical analysis", text:"Learn candlesticks, market structure, EMA/RSI, breakouts, retests and strategy planning on charts."},
      {title:"Risk-managed practice", text:"Use MT5 demo practice, stop-loss planning, position sizing and journaling to build discipline."},
    ]}
    modulesTitle="Forex course coverage"
    modules={[
      "Forex market basics, pairs, pips and sessions",
      "How brokers/platforms work and MT5 introduction",
      "Candlestick patterns and chart reading",
      "Support/resistance, trends and market structure",
      "EMA, RSI, volume and breakout/retest setups",
      "Opening Range Breakout (ORB) and strategy testing",
      "Risk management, leverage awareness and position sizing",
      "Trading psychology and personal trading plan",
    ]}
    forWho={["Beginners who want to learn Forex from scratch","Students looking for Forex classes in Pakistan","Traders who lose due to poor risk management","People who want MT5 + TradingView practical training","Anyone who wants a structured Forex learning path"]}
    faqs={faqs}
    ctaTitle="Start Forex trading with a proper plan"
    ctaText="Get the fee, schedule and level recommendation on WhatsApp. We?ll help you choose the right starting point."
    jsonLd={[
      {"@context":"https://schema.org","@type":"Course","name":"Forex Trading Course in Pakistan","description":"Forex trading education with MT5, technical analysis and risk management.","provider":{"@type":"Organization","name":SITE.name,"url":SITE.url},"url":base+"/forex-trading-course/","inLanguage":"en","areaServed":"Pakistan"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":base+"/"},{"@type":"ListItem","position":2,"name":"Forex Trading Course","item":base+"/forex-trading-course/"}]}
    ]}
  />;
}
