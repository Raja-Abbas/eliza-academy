import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trading Courses in Pakistan | Crypto, Forex & Technical Analysis",
  description: "Explore Eliza Academy's trading courses in Pakistan: beginner fundamentals, technical analysis, crypto trading, Forex, risk management and a complete 16-week programme. Online classes with WhatsApp enrollment.",
  alternates: { canonical: "/courses/" },
  keywords: ["trading courses in Pakistan","crypto trading course","forex trading course","technical analysis course","stock trading course Pakistan","online trading classes Pakistan","trading course for beginners Pakistan"],
};

const base = "https://eliza-academy.netlify.app";

export default function Page() {
  const faqs = [
    { q: "Which course should I start with?", a: "If you are a beginner, start with Level 1 (Trading Fundamentals). If you already know basics, you can join Technical Analysis or the Complete Trading Programme." },
    { q: "Are these courses available across Pakistan?", a: "Yes. Students from all cities and regions of Pakistan can join through online classes and WhatsApp enrollment support." },
    { q: "Do you guarantee profits?", a: "No. These are educational programmes only. There is no guarantee of trading profits or investment returns." },
  ];
  return <LandingPage
    eyebrow="All courses - Pakistan-wide online learning"
    title="Trading courses built for" highlight="real market skills"
    description="Choose the path that fits you: beginner fundamentals, crypto, Forex, technical analysis, or the complete 16-week trading programme. Structured lessons, practical charts, and risk-first education."
    image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80"
    imageAlt="Trading analytics dashboard and charts"
    stats={[{value:"3",label:"Levels"},{value:"4",label:"Course options"},{value:"PKR",label:"Clear fees"}]}
    points={[
      {title:"Structured levels", text:"Progress from fundamentals to technical analysis and advanced strategy development instead of learning randomly."},
      {title:"Practical tools", text:"Learn with TradingView, MetaTrader 5 demo practice, Binance market education, and a trading journal."},
      {title:"Pakistan-wide access", text:"Join from Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Quetta or any city in Pakistan via online classes."},
    ]}
    modulesTitle="Programs you can join"
    modules={[
      "Level 1: Trading Fundamentals (4 weeks / 8 classes) - Rs. 8,000",
      "Level 2: Technical Analysis (6 weeks / 12 classes) - Rs. 15,000",
      "Level 3: Advanced Trading & Strategy Development (6 weeks / 12 classes) - Rs. 20,000",
      "Complete Trading Programme (16 weeks / 32 classes) - Rs. 38,000",
      "Crypto, Forex & stock indices market education",
      "TradingView, MT5 demo practice, and trading journal",
      "Risk management, trading psychology, and personal trading plan",
    ]}
    forWho={["Beginners who want a clear starting point","Students interested in crypto or Forex","People who want structured technical analysis training","Traders who need risk management and discipline","Anyone in Pakistan looking for online trading classes"]}
    faqs={faqs}
    ctaTitle="Not sure which course is right for you?"
    ctaText="Send your details and we?ll guide you to the right level based on your experience and goals."
    jsonLd={[
      {"@context":"https://schema.org","@type":"CollectionPage","name":"Trading Courses in Pakistan","url":base+"/courses/","description":"Trading courses by Eliza Academy.","provider":{"@type":"Organization","name":SITE.name,"url":SITE.url}},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":base+"/"},{"@type":"ListItem","position":2,"name":"Courses","item":base+"/courses/"}]}
    ]}
  />;
}
