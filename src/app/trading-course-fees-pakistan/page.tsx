import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trading Course Fees in Pakistan | PKR Pricing & Schedule",
  description: "See Eliza Academy trading course fees in Pakistan. Level 1 Rs. 8,000, Level 2 Rs. 15,000, Level 3 Rs. 20,000, Complete Programme Rs. 38,000. Online classes across Pakistan.",
  alternates: { canonical: "/trading-course-fees-pakistan/" },
  keywords: ["trading course fees in Pakistan","trading course price Pakistan","crypto trading course fee","forex course price Pakistan","trading classes fees Karachi Lahore Islamabad","affordable trading course Pakistan","trading academy fees PKR"],
};

const base = "https://eliza-academy.netlify.app";

export default function Page() {
  const faqs = [
    { q: "What is the fee for the complete trading programme?", a: "The Complete Trading Programme (16 weeks, 32 classes) is Rs. 38,000." },
    { q: "Can I join one level only?", a: "Yes. You can enroll in Level 1 (Rs. 8,000), Level 2 (Rs. 15,000), or Level 3 (Rs. 20,000) separately." },
    { q: "Are there any hidden charges?", a: "The listed course fees are the programme fees shared above. Confirm current batch/schedule details on WhatsApp before enrollment." },
    { q: "Is this available across Pakistan?", a: "Yes. Students from all over Pakistan can enroll through online classes and WhatsApp support." },
  ];
  return <LandingPage
    eyebrow="Transparent PKR pricing"
    title="Trading course fees in" highlight="Pakistan"
    description="Clear, simple pricing for every level. Start with fundamentals or join the complete 16-week programme. Online classes available across Pakistan with WhatsApp enrollment."
    image="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80"
    imageAlt="Student planning and budgeting for education"
    stats={[{value:"8K",label:"Level 1 starts"},{value:"38K",label:"Complete program"},{value:"16",label:"Weeks full path"}]}
    points={[
      {title:"Level-based pricing", text:"Pay for the level you need: Fundamentals, Technical Analysis, or Advanced Strategy Development."},
      {title:"Best-value complete plan", text:"The full 16-week programme covers beginner to advanced in one structured path."},
      {title:"No fake promises", text:"Educational training only ? no profit guarantees. You get skills, practice, and structure."},
    ]}
    modulesTitle="Fee structure (PKR)"
    modules={[
      "Level 1 - Trading Fundamentals: 4 weeks / 8 classes - Rs. 8,000",
      "Level 2 - Technical Analysis: 6 weeks / 12 classes - Rs. 15,000",
      "Level 3 - Advanced Trading & Strategy Development: 6 weeks / 12 classes - Rs. 20,000",
      "Complete Trading Programme (All Levels): 16 weeks / 32 classes - Rs. 38,000",
      "Schedule: Tuesday (Theory & chart analysis, 90 min) + Thursday (Practical workshop, 90 min)",
      "Online classes available across Pakistan",
      "Enrollment and batch confirmation via WhatsApp",
    ]}
    forWho={["Students comparing trading course fees in Pakistan","Beginners who want an affordable starting level","Serious learners who want the full 16-week program","People from any city in Pakistan looking for online classes","Anyone who wants clear pricing before enrolling"]}
    faqs={faqs}
    ctaTitle="Get the latest batch and enrollment details"
    ctaText="Send your name and the level you want. We?ll confirm the schedule, fee, and next steps on WhatsApp."
    jsonLd={[
      {"@context":"https://schema.org","@type":"WebPage","name":"Trading Course Fees in Pakistan","url":base+"/trading-course-fees-pakistan/","description":"Trading course fee structure by Eliza Academy."},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":base+"/"},{"@type":"ListItem","position":2,"name":"Trading Course Fees in Pakistan","item":base+"/trading-course-fees-pakistan/"}]}
    ]}
  />;
}
