import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Technical Analysis Course in Pakistan | TradingView, Charts & ORB",
  description: "Learn technical analysis in Pakistan: candlesticks, support/resistance, market structure, EMA, RSI, volume, breakouts, retests and ORB strategy. Practical TradingView training by Eliza Academy.",
  alternates: { canonical: "/technical-analysis-course/" },
  keywords: ["technical analysis course Pakistan","TradingView course Pakistan","candlestick course","price action course Pakistan","market structure trading course","ORB strategy course","chart reading course Pakistan"],
};

const base = "https://eliza-academy.netlify.app";

export default function Page() {
  const faqs = [
    { q: "What is included in technical analysis training?", a: "You learn candlesticks, support/resistance, trends, market structure, EMA/RSI, volume, breakouts, retests, and strategy testing." },
    { q: "Will I learn TradingView?", a: "Yes. TradingView is used for chart reading, indicators, and practical market analysis." },
    { q: "Is this useful for crypto and Forex?", a: "Yes. Technical analysis skills can be applied to crypto, Forex and stock indices with proper risk management." },
    { q: "Do you teach ORB strategy?", a: "Yes. The programme includes Opening Range Breakout (ORB) and breakout/retest strategy development." },
  ];
  return <LandingPage
    eyebrow="Technical analysis & TradingView training"
    title="Read charts with" highlight="confidence"
    description="Learn technical analysis the practical way ? candlesticks, market structure, indicators, and strategy development using TradingView. Built for students across Pakistan."
    image="https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1600&q=80"
    imageAlt="Candlestick chart technical analysis"
    stats={[{value:"TV",label:"TradingView"},{value:"ORB",label:"Strategy training"},{value:"Live",label:"Chart practice"}]}
    points={[
      {title:"Price action clarity", text:"Understand what candles, levels, and structure are telling you instead of relying on random signals."},
      {title:"Indicators with purpose", text:"Use EMA, RSI and volume as tools within a strategy ? not as guesses."},
      {title:"Strategy development", text:"Build, test and journal a strategy with entries, exits, and risk rules."},
    ]}
    modulesTitle="Technical analysis topics"
    modules={[
      "Candlestick formations and chart reading",
      "Support, resistance, trends and timeframes",
      "Market structure and trend identification",
      "EMA, RSI and momentum indicators",
      "Volume analysis and confirmation",
      "Breakouts, breakdowns, retests and rejection zones",
      "15-minute Opening Range Breakout (ORB)",
      "Backtesting, journaling and trade review",
    ]}
    forWho={["Students who want to learn chart reading properly","Crypto/Forex traders who need structure","Beginners confused by indicators","Traders who want to test strategies","Anyone in Pakistan looking for TradingView training"]}
    faqs={faqs}
    ctaTitle="Learn technical analysis step by step"
    ctaText="Join a structured class with practical chart sessions and clear guidance."
    jsonLd={[
      {"@context":"https://schema.org","@type":"Course","name":"Technical Analysis Course in Pakistan","description":"Technical analysis and TradingView training covering charts, indicators and strategies.","provider":{"@type":"Organization","name":SITE.name,"url":SITE.url},"url":base+"/technical-analysis-course/","inLanguage":"en","areaServed":"Pakistan"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":base+"/"},{"@type":"ListItem","position":2,"name":"Technical Analysis Course","item":base+"/technical-analysis-course/"}]}
    ]}
  />;
}
