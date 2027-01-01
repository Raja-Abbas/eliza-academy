import { SITE } from "@/lib/site";
import EnrollForm from "@/components/EnrollForm";
import { CheckIcon, ArrowRightIcon, ChevronIcon } from "@/components/icons";

const levels = [
  { level: "Level 1", name: "Trading Fundamentals", badge: "Beginner", duration: "4 weeks", classes: "8 classes", color: "from-emerald-400/20 to-teal-500/10", accent: "text-emerald-300", items: ["Financial market basics","Trading terminology","Candlesticks and chart reading","Support and resistance","TradingView introduction"] },
  { level: "Level 2", name: "Technical Analysis", badge: "Intermediate", duration: "6 weeks", classes: "12 classes", color: "from-sky-400/20 to-indigo-500/10", accent: "text-sky-300", items: ["Market structure","Trend analysis","EMA and RSI","Volume analysis","Breakouts and retests","Opening Range Breakout (ORB)","Strategy development"] },
  { level: "Level 3", name: "Advanced Trading & Strategy Development", badge: "Advanced", duration: "6 weeks", classes: "12 classes", color: "from-amber-400/20 to-orange-500/10", accent: "text-amber-300", items: ["Advanced market structure","Multi-timeframe analysis","Liquidity concepts","Risk and position sizing","Backtesting","Trading psychology","Personal trading plan"] },
];

const tools = [
  { name: "TradingView", desc: "Chart analysis, indicators and technical studies for practical market reading.", tag: "Charts" },
  { name: "MetaTrader 5", desc: "Forex and supported market analysis with demo trading practice.", tag: "Demo Trading" },
  { name: "Binance", desc: "Cryptocurrency market education and platform demonstrations.", tag: "Crypto" },
  { name: "Trading Journal", desc: "Record trades, evaluate strategies and measure performance over time.", tag: "Performance" },
];

const pricing = [
  { name: "Trading Fundamentals", level: "Level 1", duration: "4 weeks", classes: "8 classes", fee: "Rs. 8,000", featured: false, plan: "level-1" },
  { name: "Technical Analysis", level: "Level 2", duration: "6 weeks", classes: "12 classes", fee: "Rs. 15,000", featured: false, plan: "level-2" },
  { name: "Advanced Trading", level: "Level 3", duration: "6 weeks", classes: "12 classes", fee: "Rs. 20,000", featured: false, plan: "level-3" },
  { name: "Complete Trading Programme", level: "All Levels", duration: "16 weeks", classes: "32 classes", fee: "Rs. 38,000", featured: true, note: "Best value - full beginner to advanced path", plan: "complete" },
];

const schedule = [
  { day: "Tuesday", focus: "Theory and chart analysis", duration: "90 min" },
  { day: "Thursday", focus: "Practical trading workshop", duration: "90 min" },
];

const whoFor = [
  "Complete beginners interested in financial markets",
  "Students wanting to understand cryptocurrency and Forex",
  "Individuals interested in technical analysis",
  "Aspiring traders looking for structured education",
  "Existing traders wanting to improve their analytical skills",
];

const outcomes = [
  "Explain how financial markets operate",
  "Read and interpret candlestick charts",
  "Identify basic market structures and trends",
  "Apply technical analysis tools",
  "Develop and test a trading strategy",
  "Calculate position sizes and trading risk",
  "Maintain a trading journal",
  "Build a structured trading plan",
];

const departments = [
  {
    name: "Trading & Financial Markets",
    status: "Open for enrollment",
    active: true,
    icon: "chart",
    desc: "The academy's flagship practical programme. Students learn how financial markets work with responsible risk management ? not unrealistic promises of getting rich.",
    items: ["Cryptocurrency trading", "Forex and gold market education", "Market structure and price action", "Technical analysis", "Risk management", "Trading psychology", "Practical chart analysis and simulated trading"],
  },
  {
    name: "Professional Development",
    status: "Planned department",
    active: false,
    icon: "briefcase",
    desc: "Career and workplace skills designed to build confidence, communication, and professional readiness.",
    items: ["Communication skills", "English speaking and writing", "Business management", "Leadership and confidence development", "Entrepreneurship", "Career preparation"],
  },
  {
    name: "Technology & Digital Skills",
    status: "Planned department",
    active: false,
    icon: "laptop",
    desc: "Modern digital skills for students who want to build, create, and work with technology.",
    items: ["Graphic designing", "Web development", "Programming", "Artificial intelligence", "Digital marketing", "Business automation"],
  },
  {
    name: "Personal Development",
    status: "Planned department",
    active: false,
    icon: "mind",
    desc: "Core life skills that support academic, professional, and personal growth.",
    items: ["Critical thinking", "Problem-solving", "Public speaking", "Discipline and accountability", "Teamwork", "Decision-making"],
  },
];

const faqs = [
  { q: "Is this trading course for beginners?", a: "Yes. Level 1 starts from the basics and is designed for complete beginners. You can progress to Level 2 and Level 3 as your skills grow." },
  { q: "Do I need to trade with real money?", a: "No. Students are not required to trade with real money. Learning includes demo/practice environments and paper-trading style exercises." },
  { q: "Does this course guarantee profits?", a: "No. This is an educational programme, not a guarantee of trading profits or investment returns. The focus is on knowledge, discipline, risk management, and responsible decision-making." },
  { q: "What markets are covered?", a: "The programme covers financial market fundamentals including cryptocurrency, Forex, and stock indices, with practical chart analysis and strategy development." },
  { q: "Can I join from any city in Pakistan?", a: "Yes. Students from Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Quetta, Faisalabad, Multan, and all other cities/regions of Pakistan can join through online learning and WhatsApp enrollment support." },
  { q: "What is the class schedule?", a: "The planned schedule is two evenings per week: Tuesday (Theory and chart analysis, 90 min) and Thursday (Practical trading workshop, 90 min). Contact us to confirm the next batch timing." },
  { q: "Which software/tools will I learn?", a: "Students learn practical tools including TradingView for chart analysis, MetaTrader 5 for demo trading practice, Binance for crypto market education/demonstrations, and a trading journal for performance tracking." },
  { q: "How do I enroll?", a: "Message us on WhatsApp or email with the level/program you want. We will confirm the schedule, fee, and enrollment steps." },
  { q: "Who is the instructor?", a: "The programme is led by Elizabeth C.J. Walker, Founder & Lead Trading Instructor at Eliza Academy, specialising in practical trading education and technical chart analysis." },
];


const coverage = [
  { name: "Punjab", cities: ["Lahore", "Rawalpindi", "Faisalabad", "Multan", "Gujranwala", "Sialkot", "Bahawalpur", "Sargodha"] },
  { name: "Sindh", cities: ["Karachi", "Hyderabad", "Sukkur", "Larkana"] },
  { name: "Khyber Pakhtunkhwa", cities: ["Peshawar", "Abbottabad", "Mardan", "Swat", "Mansehra"] },
  { name: "Balochistan", cities: ["Quetta", "Gwadar", "Khuzdar"] },
  { name: "Islamabad & AJK/GB", cities: ["Islamabad", "Mirpur (AJK)", "Muzaffarabad", "Gilgit", "Skardu"] },
];
const ticker = ["Crypto", "Forex", "Stock Indices", "Price Action", "Risk Management", "Trading Psychology", "TradingView", "MetaTrader 5", "ORB Strategy", "Paper Trading"];

const IMGS = {
  hero: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80",
  chart: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1200&q=80",
  laptop: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  mentor: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  market: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80",
};

function DeptIcon({ kind }: { kind: string }) {
  const c = "w-5 h-5";
  if (kind === "chart") return (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-7"/><circle cx="19" cy="6" r="1.2" fill="currentColor" stroke="none"/></svg>);
  if (kind === "briefcase") return (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></svg>);
  if (kind === "laptop") return (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>);
  return (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3a7 7 0 0 0-4 12.7V18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 3Z"/><path d="M9 21h6"/></svg>);
}

export default function Home() {
  const areaServed = ["Pakistan","Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan","Islamabad","Azad Kashmir","Gilgit-Baltistan","Karachi","Lahore","Islamabad","Rawalpindi","Faisalabad","Multan","Peshawar","Quetta","Sialkot","Gujranwala","Hyderabad","Abbottabad"];
  const schemas = [
    { "@context": "https://schema.org", "@type": "EducationalOrganization", name: SITE.name, url: SITE.url, email: SITE.email, description: SITE.description, areaServed: areaServed, contactPoint: { "@type": "ContactPoint", contactType: "enrollment", telephone: "+92-316-0539959", availableLanguage: ["English","Urdu"] } },
    { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: "en", potentialAction: { "@type": "ContactAction", target: SITE.whatsapp, name: "Enroll or enquire" } },
    {
      "@context": "https://schema.org", "@type": "Course",
      name: "Trading & Financial Markets Programme",
      description: SITE.description,
      provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
      instructor: { "@type": "Person", name: "Elizabeth C.J. Walker", jobTitle: "Founder & Lead Trading Instructor", worksFor: { "@type": "Organization", name: SITE.name }, knowsAbout: ["Technical analysis","Cryptocurrency trading","Forex trading","Stock indices","Price action","TradingView","Risk management","Trading psychology","Opening Range Breakout"], description: "Trading educator specialising in practical chart analysis, technical analysis, and structured trading education for beginners to advanced learners." },
      educationalLevel: "Beginner to Advanced",
      areaServed: areaServed,
      inLanguage: "en",
      url: SITE.url,
      teaches: ["Trading fundamentals","Technical analysis","Risk management","Trading psychology","TradingView","MetaTrader 5","Cryptocurrency market basics","Forex basics","Stock indices basics"],
      hasCourseInstance: [
        { "@type": "CourseInstance", name: "Level 1 - Trading Fundamentals", courseMode: ["online","onsite"] },
        { "@type": "CourseInstance", name: "Level 2 - Technical Analysis", courseMode: ["online","onsite"] },
        { "@type": "CourseInstance", name: "Level 3 - Advanced Trading & Strategy Development", courseMode: ["online","onsite"] },
      ],
      offers: pricing.map((p) => ({ "@type": "Offer", name: p.name, price: p.fee.replace(/[^0-9]/g, ""), priceCurrency: "PKR", category: p.level, availability: "https://schema.org/InStock", url: SITE.url })),
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }] },
  ];

  return (
    <main className="overflow-x-hidden">
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b14]/80 backdrop-blur-xl">
        <div className="container-shell h-[72px] flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-12 w-[140px] flex items-center justify-center overflow-hidden">
              <img src="/logo.jpeg" alt="Eliza Academy logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="font-display font-bold leading-none text-white tracking-tight text-lg">Eliza Academy</div>
              <div className="text-[11px] text-slate-400 mt-1 tracking-wide">TRADING &amp; FINANCIAL MARKETS</div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-6 text-sm text-slate-300">
            <a href="#departments" className="hover:text-amber-300 transition">Departments</a>
            <a href="/courses/" className="hover:text-amber-300 transition">Trading Courses</a>
            <a href="#pricing" className="hover:text-amber-300 transition">Fees</a>
            <a href="#schedule" className="hover:text-amber-300 transition">Schedule</a>
            <a href="#faq" className="hover:text-amber-300 transition">FAQs</a>
          </nav>
          <a href="#enroll" className="btn-primary !px-5 !py-3">Enroll Now</a>
        </div>
      </header>

      <section id="home" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="glow anim-pulse-glow" style={{width:520,height:520,top:-80,left:-60,background:"rgba(251,191,36,.35)"}} />
        <div className="glow anim-pulse-glow" style={{width:420,height:420,top:120,right:-40,background:"rgba(56,189,248,.28)",animationDelay:"1.5s"}} />
        <div className="glow anim-pulse-glow" style={{width:340,height:340,bottom:0,left:"35%",background:"rgba(167,139,250,.22)",animationDelay:"3s"}} />
        <div className="container-shell relative">
          <div className="grid lg:grid-cols-2 gap-10 xl:gap-14 items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 mb-6">
                <span className="dot dot-amber" /> 3-Level Trading Program &bull; Beginner to Advanced
              </div>
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[4.2rem] font-extrabold tracking-tight leading-[1.03]">
                Master Trading &amp; <span className="grad-text">Financial Markets</span> with Confidence
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
                Learn crypto, Forex &amp; stock indices through a structured 3-level programme &mdash; from fundamentals to advanced strategy development, with real chart practice and risk-first discipline.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#enroll" className="btn-primary text-base">Enroll Now <ArrowRightIcon className="w-4 h-4 ml-2" /></a>
                <a href="#pricing" className="btn-outline text-base">View Fees</a>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
                {["3 progressive levels","Practical chart workshops","Demo/paper trading - no real money required"].map((t) => (
                  <div key={t} className="flex items-center gap-2"><span className="text-emerald-400"><CheckIcon className="w-4 h-4" /></span><span>{t}</span></div>
                ))}
              </div>
              <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
                {[["3","Levels"],["16","Weeks (full program)"],["32","Classes total"]].map(([v,l]) => (
                  <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                    <div className="stat-value">{v}</div>
                    <div className="text-xs text-slate-400 mt-2 leading-snug">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="hero-img-wrap aspect-[4/3] lg:aspect-[5/4]">
                <img src={IMGS.hero} alt="Trading charts and financial market analysis on screen" className="img-cover" loading="eager" fetchPriority="high" />
                <div className="absolute left-4 right-4 bottom-4 z-10 card p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-amber-300 font-semibold mb-1">STRUCTURED LEARNING PATH</div>
                      <div className="font-display font-bold text-white text-lg">Fundamentals &rarr; Analysis &rarr; Strategy</div>
                    </div>
                    <div className="hidden sm:flex h-12 w-12 rounded-full bg-emerald-400/15 border border-emerald-400/30 items-center justify-center text-emerald-300"><ArrowRightIcon className="w-5 h-5 -rotate-45" /></div>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="card px-4 py-3 flex items-center gap-3"><span className="dot" /><div><div className="text-[11px] text-slate-400">Market focus</div><div className="text-sm font-semibold text-white">Crypto &bull; Forex &bull; Indices</div></div></div>
                <div className="card px-4 py-3 flex items-center gap-3"><span className="dot dot-sky" /><div><div className="text-[11px] text-slate-400">Practice</div><div className="text-sm font-semibold text-white">Demo / Paper Trading</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-white/10 bg-white/[0.02] py-5">
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} className="ticker-pill"><span className={i % 3 === 0 ? "dot" : i % 3 === 1 ? "dot dot-amber" : "dot dot-sky"} />{t}</span>
            ))}
          </div>
        </div>
      </div>

      <section id="program" className="section relative border-t border-white/10 bg-[#0a1020] overflow-hidden">
        <div className="glow" style={{width:420,height:420,top:40,right:0,background:"rgba(56,189,248,.18)"}} />
        <div className="glow" style={{width:320,height:320,bottom:40,left:0,background:"rgba(251,191,36,.12)"}} />
        <div className="container-shell relative">
          <div className="max-w-3xl mb-12">
            <div className="section-kicker">Program Structure</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-5">A 3-level path so you <span className="grad-text">progress properly</span></h2>
            <p className="muted text-lg leading-relaxed">Instead of trying to learn everything at once, the programme is divided into three levels. Start from fundamentals, build technical analysis skills, then move to advanced strategy development.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {levels.map((lv) => (
              <div key={lv.level} className={"card card-hover p-7 bg-gradient-to-br " + lv.color + " flex flex-col"}>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className={"text-xs font-bold tracking-widest uppercase " + lv.accent}>{lv.level}</span>
                  <span className="text-[11px] px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/10">{lv.badge}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">{lv.name}</h3>
                <div className="flex flex-wrap gap-3 text-xs text-slate-300 mb-5">
                  <span className="px-3 py-1 rounded-full bg-black/20 border border-white/10">{lv.duration}</span>
                  <span className="px-3 py-1 rounded-full bg-black/20 border border-white/10">{lv.classes}</span>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-300 flex-1">
                  {lv.items.map((it) => <li key={it} className="flex gap-2.5"><span className="text-amber-400 mt-0.5"><ChevronIcon className="w-4 h-4" /></span><span>{it}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-6">* Schedule and batch availability are confirmed on WhatsApp before enrollment.</p>
        </div>
      </section>

      <section id="tools" className="section border-t border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="section-kicker">Practical software &amp; tools</div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mb-5">Learn with real <span className="grad-text-warm">trading tools</span></h2>
              <p className="muted text-lg leading-relaxed mb-8">Students learn to use actual charting and practice platforms so the concepts are not just theory. The focus is education, analysis, and safe practice.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {tools.map((t) => (
                  <div key={t.name} className="card card-hover p-5">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <h3 className="font-display font-semibold text-white text-lg">{t.name}</h3>
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-200 border border-amber-400/20">{t.tag}</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]">
                <img src={IMGS.laptop} alt="Trading analytics dashboard and charts on laptop" className="img-cover" loading="lazy" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]"><img src={IMGS.chart} alt="Candlestick chart analysis" className="img-cover" loading="lazy" /></div>
                <div className="card p-5 flex flex-col justify-center">
                  <div className="text-amber-300 font-display font-bold text-xl">Practice-first</div>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">Charts, demo environments, and journaling &mdash; no real money required.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="departments" className="section border-t border-white/10 bg-[#0a1020] relative overflow-hidden">
        <div className="glow anim-pulse-glow" style={{width:420,height:420,top:-40,right:"-5%",background:"rgba(56,189,248,.12)"}} />
        <div className="container-shell relative">
          <div className="max-w-3xl mb-12">
            <div className="section-kicker">Academy departments</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">More than one skill. <span className="grad-text">One academy vision.</span></h2>
            <p className="muted text-lg leading-relaxed">Eliza Academy is being built as a practical learning academy. Trading &amp; Financial Markets is our current open programme, with more departments planned as the academy grows.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {departments.map((d) => (
              <div key={d.name} className={"card card-hover p-7 " + (d.active ? "border-amber-400/35 ring-glow bg-gradient-to-b from-amber-400/[0.08] to-white/[0.02]" : "")}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className={"h-11 w-11 rounded-xl border flex items-center justify-center " + (d.active ? "bg-amber-400/15 border-amber-400/25 text-amber-300" : "bg-white/5 border-white/10 text-sky-300")}>
                      <DeptIcon kind={d.icon} />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{d.name}</h3>
                  </div>
                  <span className={"text-[10px] px-2.5 py-1 rounded-full border font-semibold uppercase tracking-wider whitespace-nowrap " + (d.active ? "bg-emerald-400/10 text-emerald-300 border-emerald-400/20" : "bg-white/5 text-slate-300 border-white/10")}>{d.status}</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-5">{d.desc}</p>
                <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-300">
                  {d.items.map((it) => (
                    <li key={it} className="flex gap-2.5"><span className={d.active ? "text-amber-400 mt-0.5" : "text-sky-400 mt-0.5"}><ChevronIcon className="w-4 h-4" /></span><span>{it}</span></li>
                  ))}
                </ul>
                {d.active ? (
                  <a href="#enroll" className="btn-primary mt-6 inline-flex">Enroll in Trading Programme</a>
                ) : (
                  <p className="mt-6 text-xs text-slate-400">Availability and details will be announced. <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:text-amber-200 underline underline-offset-2">Ask on WhatsApp</a>.</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section border-t border-white/10 bg-[#0a1020] relative overflow-hidden">
        <div className="glow anim-pulse-glow" style={{width:360,height:360,top:80,left:"20%",background:"rgba(251,191,36,.14)"}} />
        <div className="container-shell relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="section-kicker justify-center before:hidden"><span className="inline-block w-7 h-[2px] rounded-full bg-gradient-to-r from-amber-400 to-sky-400 mr-2" />Course Fees<span className="inline-block w-7 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-violet-400 ml-2" /></div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">Simple, transparent <span className="grad-text">pricing</span></h2>
            <p className="muted text-lg">Choose a single level or take the complete programme for the best value. Fees in Pakistani Rupees (PKR).</p>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {pricing.map((p) => (
              <div key={p.name} className={"card card-hover p-7 flex flex-col " + (p.featured ? "border-amber-400/40 bg-gradient-to-b from-amber-400/10 to-white/[0.03] ring-glow relative" : "")}>
                {p.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 text-xs font-extrabold tracking-wide shadow-lg">BEST VALUE</div>}
                <div className="text-xs font-bold tracking-widest uppercase text-amber-300 mb-2">{p.level}</div>
                <h3 className="text-xl font-display font-bold text-white mb-3">{p.name}</h3>
                <div className="text-3xl font-extrabold grad-text-warm mb-1">{p.fee}</div>
                <p className="text-sm text-slate-400 mb-5">{p.duration} &bull; {p.classes}</p>
                {p.note && <p className="text-xs text-emerald-300 mb-5">{p.note}</p>}
                <div className="mt-auto">
                  <a href={"?plan=" + p.plan + "#enroll"} className={p.featured ? "btn-primary w-full" : "btn-outline w-full"}>Enroll Now</a>
                  <p className="text-[11px] text-slate-400 mt-3 text-center">Opens form with {p.level} selected</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-6 text-center">Educational programme only. No guarantee of trading profits or investment returns. No real-money trading required.</p>
        </div>
      </section>

      <section id="schedule" className="section border-t border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="card p-8">
              <div className="section-kicker">Teaching schedule</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Two focused evenings per week</h2>
              <p className="muted mb-6 leading-relaxed">The planned weekly structure balances theory with hands-on practice so students can learn, apply, and improve consistently.</p>
              <div className="space-y-4">
                {schedule.map((s) => (
                  <div key={s.day} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-amber-400/20 to-sky-400/20 border border-white/10 flex items-center justify-center text-amber-300 font-display font-bold">{s.day.slice(0,3)}</div>
                      <div>
                        <div className="font-semibold text-white text-lg font-display">{s.day}</div>
                        <div className="text-sm text-slate-400">{s.focus}</div>
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-amber-200 bg-amber-400/10 border border-amber-400/20 px-3 py-1.5 rounded-full">{s.duration}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-5">* Final batch timing is confirmed on WhatsApp based on availability.</p>

              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="section-kicker">How it works</div>
                <ol className="space-y-4 text-slate-300">
                  {[
                    ["Fill the form", "Share your name, number, level and question."],
                    ["WhatsApp opens", "Your details are pre-filled in a WhatsApp message to us."],
                    ["We confirm", "We reply with fee, schedule and next batch details."],
                  ].map((s, i) => (
                    <li key={s[0]} className="flex gap-4">
                      <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-amber-400/25 to-sky-400/20 border border-white/10 text-amber-300 flex items-center justify-center font-display font-bold shrink-0">{i+1}</span>
                      <div><div className="font-semibold text-white font-display">{s[0]}</div><div className="text-sm mt-1 text-slate-400 leading-relaxed">{s[1]}</div></div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div id="enroll">
              <div className="mb-5">
                <div className="section-kicker">Enroll / Ask a question</div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">Send your details on WhatsApp</h2>
                <p className="muted leading-relaxed">Fill this form and WhatsApp will open with your details already written. We&rsquo;ll reply with the schedule, fee, and next steps.</p>
              </div>
              <EnrollForm />
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="section border-t border-white/10 bg-[#0a1020]">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/5]">
                  <img src={IMGS.chart} alt="Candlestick trading chart close up" className="img-cover" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/5]">
                  <img src={IMGS.market} alt="Stock market data and charts" className="img-cover" loading="lazy" />
                </div>
                <div className="card p-5">
                  <div className="text-amber-300 font-display font-bold text-2xl">Risk First</div>
                  <p className="text-sm text-slate-400 mt-2">Protect capital before pursuing returns.</p>
                </div>
                <div className="card p-5 bg-gradient-to-br from-sky-400/10 to-transparent">
                  <div className="text-sky-300 font-display font-bold text-2xl">Real Skills</div>
                  <p className="text-sm text-slate-400 mt-2">Charts, structure, strategy &amp; discipline.</p>
                </div>
              </div>
            </div>
            <div>
              <div className="section-kicker">Why Eliza Academy</div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight mb-6">Built for <span className="grad-text-warm">real understanding</span>, not hype</h2>
              <p className="muted text-lg leading-relaxed mb-6">Most beginners get lost in random indicators and hype. We teach a structured way to read markets, manage risk, and make disciplined decisions.</p>
              <div className="space-y-4">
                {[
                  ["Structured 3-level path", "Progress from fundamentals to technical analysis to advanced strategy development."],
                  ["Practical & visual learning", "Live chart demonstrations, scenarios, backtesting and demo/paper-trading practice."],
                  ["Education with integrity", "No profit promises, no hype. Just skills, discipline, and responsible decision-making."],
                ].map(([t,d]) => (
                  <div key={t} className="flex gap-4 card p-5 card-hover">
                    <div className="mt-1 h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400/25 to-sky-400/20 border border-white/10 flex items-center justify-center text-amber-300 shrink-0"><CheckIcon className="w-5 h-5" /></div>
                    <div><div className="font-semibold text-white font-display text-lg">{t}</div><p className="text-sm text-slate-400 mt-1 leading-relaxed">{d}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="container-shell grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="card p-8">
            <div className="section-kicker">Who is this for?</div>
            <h2 className="font-display text-3xl font-bold mb-6">Built for beginners to improving traders</h2>
            <ul className="space-y-4 text-slate-300">
              {whoFor.map((x, i) => (
                <li key={x} className="flex gap-4 items-start">
                  <span className="mt-0.5 h-8 w-8 rounded-lg bg-gradient-to-br from-amber-400/20 to-sky-400/20 border border-white/10 flex items-center justify-center text-amber-300 text-sm font-bold shrink-0">{i+1}</span>
                  <span className="pt-1">{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card overflow-hidden relative min-h-[320px]">
            <img src={IMGS.mentor} alt="Students learning and collaborating on a laptop" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/45 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="card p-5 max-w-md">
                <div className="text-amber-300 font-semibold text-sm mb-1">Supportive learning environment</div>
                <p className="text-white font-display text-xl font-bold">Ask questions. Practice safely. Build confidence.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="outcomes" className="section border-t border-white/10 bg-[#0a1020]">
        <div className="container-shell">
          <div className="max-w-3xl mb-10">
            <div className="section-kicker">Course outcomes</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">By the end, you will be able to...</h2>
            <p className="muted text-lg">Practical skills you can apply with discipline and a clear plan.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {outcomes.map((o, i) => (
              <div key={o} className="card card-hover p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-400/20 to-sky-400/20 border border-white/10 flex items-center justify-center text-emerald-300"><CheckIcon className="w-5 h-5" /></div>
                  <span className="text-xs text-slate-500 font-display">{"0" + (i + 1)}</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{o}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="instructor" className="section border-t border-white/10 relative overflow-hidden">
        <div className="glow anim-pulse-glow" style={{width:420,height:420,top:40,left:"5%",background:"rgba(251,191,36,.16)"}} />
        <div className="glow anim-pulse-glow" style={{width:360,height:360,bottom:20,right:"8%",background:"rgba(56,189,248,.14)",animationDelay:"1.5s"}} />
        <div className="container-shell relative">
          <div className="max-w-3xl mb-10">
            <div className="section-kicker">Meet your instructor</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">Learn from <span className="grad-text">Elizabeth C.J. Walker</span></h2>
            <p className="muted text-lg leading-relaxed">A dedicated trading educator focused on practical chart analysis, structured strategies, and disciplined risk management.</p>
          </div>
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 items-start">
          <div className="card p-6 sm:p-8 shimmer-border">
            <div className="relative mb-6">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-r from-amber-400/25 via-sky-400/15 to-violet-400/25 blur-2xl anim-pulse-glow"></div>
              <div className="relative rounded-[1.5rem] overflow-hidden border border-amber-300/30 shadow-2xl shadow-amber-500/10 bg-[#0b1220]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-amber-200/10 z-10 pointer-events-none"></div>
                <img src="/elizabeth-walker.jpeg" alt="Elizabeth C.J. Walker - Founder and Lead Trading Instructor at Eliza Academy" className="w-full aspect-[4/4.8] object-cover object-top brightness-[1.08] contrast-[1.02] saturate-[1.05]" loading="lazy" />
                <div className="absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-6 bg-gradient-to-t from-[#070b14] via-[#070b14]/85 to-transparent">
                  <p className="text-amber-300 text-sm font-semibold tracking-wide mb-1">Founder &amp; Lead Trading Instructor</p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">Elizabeth C.J. Walker</h3>
                  <p className="text-slate-300 mt-2">Eliza Academy</p>
                </div>
              </div>
            </div>
            <p className="text-slate-300 leading-relaxed text-[1.02rem]">
              Elizabeth specialises in practical trading education, technical chart analysis and structured trading strategies. Her trading education focuses on cryptocurrency markets, price action, market structure, technical indicators, breakout and retest strategies, and the 15-Minute Opening Range Breakout (ORB) methodology.
            </p>
            <p className="text-slate-300 mt-4 leading-relaxed text-[1.02rem]">
              Through practical demonstrations, structured lessons and simulated trading exercises, she aims to help students understand financial markets, develop analytical skills and establish disciplined trading habits.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="ticker-pill"><span className="dot dot-amber" />Price Action</span>
              <span className="ticker-pill"><span className="dot dot-sky" />ORB Strategy</span>
              <span className="ticker-pill"><span className="dot" />Risk Discipline</span>
            </div>
          </div>
          <div className="space-y-5">
            <div className="card p-7">
              <h3 className="font-display text-xl font-semibold mb-4 text-white">Teaching philosophy</h3>
              <ul className="space-y-3 text-slate-200">
                {["Understand the market before risking capital.","Develop a strategy before executing a trade.","Protect your capital before pursuing returns."].map((p) => (
                  <li key={p} className="flex gap-3"><span className="text-amber-400 mt-0.5"><ArrowRightIcon className="w-4 h-4" /></span><span>{p}</span></li>
                ))}
              </ul>
            </div>
            <div className="card p-7 border-amber-400/20 bg-gradient-to-br from-amber-400/10 to-transparent">
              <h3 className="font-display text-xl font-semibold mb-4 text-amber-200">Areas of instruction</h3>
              <div className="flex flex-wrap gap-2">
                {["Cryptocurrency market fundamentals","Technical analysis & price action","Candlestick patterns","EMA & RSI indicators","Market structure & trend identification","15-Minute ORB strategy","Breakout & retest confirmation","Risk & position sizing","Trading psychology","TradingView & trading journals"].map((a) => (
                  <span key={a} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200">{a}</span>
                ))}
              </div>
            </div>
            <div className="card p-7">
              <h3 className="font-display text-xl font-semibold mb-4 text-white">What you learn with Elizabeth</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                {[
                  "Step-by-step trading education for beginners to advanced learners in Pakistan",
                  "Live-style chart reading on TradingView for crypto, Forex and stock indices",
                  "Practical ORB, breakout/retest and price-action strategy building",
                  "Risk management, position sizing and trading journal discipline",
                  "Personal trading plan with responsible, no-hype guidance",
                ].map((p) => (
                  <li key={p} className="flex gap-3"><span className="text-emerald-400 mt-0.5"><CheckIcon className="w-4 h-4" /></span><span>{p}</span></li>
                ))}
              </ul>
            </div>
            <div className="card p-6 bg-gradient-to-r from-amber-400/10 to-sky-400/10 border-amber-400/20">
              <p className="text-sm text-slate-200 mb-4"><span className="text-amber-300 font-semibold">Learn directly with Elizabeth Walker.</span> Get course guidance, schedule, and the right level for you on WhatsApp.</p>
              <a href="#enroll" className="btn-primary !py-3 !px-5">Enroll with Elizabeth</a>
            </div>
          </div>
        </div>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="container-shell">
          <div className="max-w-3xl mb-10">
            <div className="section-kicker">Explore courses</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">Choose your <span className="grad-text">learning path</span></h2>
            <p className="muted text-lg leading-relaxed">Focused pages for the most searched trading courses in Pakistan. Pick your interest and enroll on WhatsApp.</p>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {[
              {href:"/crypto-trading-course/", title:"Crypto Trading Course", text:"Learn cryptocurrency markets, charts, risk and strategy.", img:"https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=900&q=80"},
              {href:"/forex-trading-course/", title:"Forex Trading Course", text:"Forex basics, MT5 demo practice, technical analysis and risk control.", img:"https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=900&q=80"},
              {href:"/technical-analysis-course/", title:"Technical Analysis Course", text:"Candlesticks, market structure, TradingView, ORB and backtesting.", img:"https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=900&q=80"},
              {href:"/trading-course-fees-pakistan/", title:"Fees in Pakistan (PKR)", text:"See clear level-wise pricing, schedule and complete programme fee.", img:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80"},
            ].map((c) => (
              <a key={c.href} href={c.href} className="card card-hover overflow-hidden group">
                <div className="aspect-[4/3] overflow-hidden"><img src={c.img} alt={c.title} className="img-cover group-hover:scale-[1.03] transition duration-500" loading="lazy" /></div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold text-white mb-2">{c.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-3">{c.text}</p>
                  <span className="text-amber-300 text-sm font-semibold">Explore <span className="inline-flex align-middle"><ArrowRightIcon className="w-4 h-4" /></span></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="coverage" className="section border-t border-white/10">
        <div className="container-shell">
          <div className="max-w-3xl mb-10">
            <div className="section-kicker">Across Pakistan</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">Learn from anywhere in <span className="grad-text">Pakistan</span></h2>
            <p className="muted text-lg leading-relaxed">Eliza Academy supports students across Pakistan through online learning and WhatsApp enrollment support. Whether you are in a major city or another area, you can join, ask questions, and start learning.</p>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-4">
            {coverage.map((r) => (
              <div key={r.name} className="card p-5">
                <h3 className="font-display font-semibold text-white mb-3">{r.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {r.cities.map((c) => <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">{c}</span>)}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-300"><span className="text-amber-300 font-semibold">Not in this list?</span> No problem ? students from all cities and regions of Pakistan can contact us on WhatsApp for enrollment.</p>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2.5 !px-4 shrink-0">Ask on WhatsApp</a>
          </div>
        </div>
      </section>

      <section id="faq" className="section border-t border-white/10 bg-[#0a1020]">
        <div className="container-shell max-w-4xl">
          <div className="text-center mb-10">
            <div className="section-kicker justify-center before:hidden"><span className="inline-block w-7 h-[2px] rounded-full bg-gradient-to-r from-amber-400 to-sky-400 mr-2" />FAQ<span className="inline-block w-7 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-violet-400 ml-2" /></div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">Frequently asked <span className="grad-text">questions</span></h2>
            <p className="muted">Everything you need to know before enrolling.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="card p-5 sm:p-6 group">
                <summary className="cursor-pointer font-semibold text-white list-none flex items-center justify-between gap-4">
                  <span className="font-display text-[1.02rem]">{f.q}</span>
                  <span className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-300 group-open:rotate-45 transition shrink-0">+</span>
                </summary>
                <p className="mt-4 text-slate-300 leading-relaxed pl-1">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="container-shell">
          <div className="card p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="section-kicker">Our network</div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold mb-3">Also from our education network</h2>
              <p className="muted leading-relaxed">Eliza Academy is part of the same team behind <span className="text-white font-semibold">RA Academy</span> ? an online tuition and skill-courses platform for school/college students. If you need subject tuition or AI/coding courses, visit RA Academy.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a href="https://ra-academy-atd.netlify.app/" target="_blank" rel="noopener noreferrer" className="btn-outline">Visit RA Academy <ArrowRightIcon className="w-4 h-4 ml-2" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMGS.chart} alt="" className="w-full h-full object-cover opacity-20" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/90 to-[#070b14]/70" />
        </div>
        <div className="container-shell relative">
          <div className="max-w-3xl">
            <div className="section-kicker">Start your journey</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-5 leading-tight">Ready to learn trading the <span className="grad-text-warm">professional way</span>?</h2>
            <p className="text-slate-300 text-lg max-w-2xl mb-8 leading-relaxed">Join Eliza Academy&rsquo;s Trading &amp; Financial Markets Programme. Message us for the latest batch, schedule, and enrollment details.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#enroll" className="btn-primary text-base">Enroll / Ask on WhatsApp</a>
              <a href={"mailto:" + SITE.email} className="btn-outline text-base">Email Us</a>
            </div>
            <p className="text-xs text-slate-400 mt-6">Educational programme only. No guarantee of trading profits or investment returns.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-6 bg-[#050912]">
        <div className="container-shell flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          <div className="flex items-center gap-4">
            <div className="h-10 w-[120px] flex items-center justify-center overflow-hidden shrink-0">
              <img src="/logo.jpeg" alt="Eliza Academy logo" className="h-full w-full object-contain" />
            </div>
            <p className="text-sm text-slate-400"><span className="text-white font-semibold">Eliza Academy</span> <span className="text-slate-600 mx-2">|</span> <span className="text-slate-500">&copy; {new Date().getFullYear()} Educational purposes only.</span></p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-400">
            <a href="/courses/" className="hover:text-amber-300 transition">Courses</a>
            <a href="/crypto-trading-course/" className="hover:text-amber-300 transition">Crypto</a>
            <a href="/forex-trading-course/" className="hover:text-amber-300 transition">Forex</a>
            <a href="/trading-course-fees-pakistan/" className="hover:text-amber-300 transition">Fees</a>
            <a href="https://ra-academy-atd.netlify.app/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition">RA Academy</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition">WhatsApp</a>
          </div>
        </div>
      </footer>
    </main>
  );
}






