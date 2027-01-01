import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Our Network | RA Academy & Eliza Academy",
  description: "Eliza Academy and RA Academy are sister platforms under the same education network. Eliza Academy offers trading and financial markets education, while RA Academy offers online tuition and skill courses for students.",
  alternates: { canonical: "/our-network/" },
  keywords: ["Eliza Academy network","RA Academy sister platform","online tuition and trading academy Pakistan","RA Academy","Eliza Academy"],
};

export default function Page() {
  const faqs = [
    { q: "Are Eliza Academy and RA Academy connected?", a: "Yes. Eliza Academy and RA Academy are sister platforms under the same education network. Each platform focuses on a different learning area." },
    { q: "What does RA Academy offer?", a: "RA Academy offers online tuition for school/college students and skill courses such as AI, coding, web development, and office automation. Visit ra-academy-atd.netlify.app for details." },
    { q: "What does Eliza Academy offer?", a: "Eliza Academy focuses on Trading & Financial Markets education (crypto, Forex, stock indices, technical analysis, risk management) and is expanding into additional learning departments." },
  ];
  return <LandingPage
    eyebrow="Sister platforms"
    title="One network," highlight="two learning platforms"
    description="Eliza Academy and RA Academy are part of the same education network. We build practical learning options for different goals ? from school tuition and digital skills to financial markets education."
    image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80"
    imageAlt="Students learning together"
    stats={[{value:"2",label:"Platforms"},{value:"PK",label:"Pakistan-wide"},{value:"Online",label:"Learning support"}]}
    points={[
      {title:"RA Academy", text:"Online tuition for Class 1-12 and skill courses (AI, coding, web development, office automation). Visit ra-academy-atd.netlify.app."},
      {title:"Eliza Academy", text:"Trading & Financial Markets programme with practical chart-based learning, risk management, and live online classes."},
      {title:"Same team, clear focus", text:"Each platform has its own focus so students get relevant courses, clear information, and direct WhatsApp support."},
    ]}
    modulesTitle="Explore the platforms"
    modules={[
      "RA Academy ? Online tuition (Class 1-12), Pakistan & overseas students",
      "RA Academy ? Skill courses: AI, coding, web development, office automation",
      "Eliza Academy ? Trading & Financial Markets (crypto, Forex, stock indices)",
      "Eliza Academy ? Technical analysis, TradingView, MT5, risk management",
      "Eliza Academy ? Planned departments: professional development, tech/digital skills, personal development",
      "WhatsApp support for both platforms: +92 316 0539959"
    ]}
    forWho={["Students who need school/college tuition (RA Academy)", "Learners who want AI/coding/digital skills (RA Academy)", "Beginners who want trading and financial markets education (Eliza Academy)", "Families looking for clear, WhatsApp-supported enrollment"]}
    faqs={faqs}
    ctaTitle="Need the right platform?"
    ctaText="For tuition and skill courses, visit RA Academy. For trading and financial markets education, enroll with Eliza Academy on WhatsApp."
    jsonLd={[
      {"@context":"https://schema.org","@type":"WebPage","name":"Our Network | Eliza Academy & RA Academy","url":"https://eliza-academy.netlify.app/our-network/","description":"Sister education platforms under the same network: RA Academy and Eliza Academy."},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://eliza-academy.netlify.app/"},{"@type":"ListItem","position":2,"name":"Our Network","item":"https://eliza-academy.netlify.app/our-network/"}]},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))}
    ]}
  />;
}
