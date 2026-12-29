import { SITE } from "@/lib/site";

const modules = [
  { title: "1. Introduction to Financial Markets", items: ["Understanding financial markets", "Cryptocurrency, Forex and stock indices", "Exchanges, brokers and trading platforms", "Market participants and liquidity", "Trading terminology and basic concepts"] },
  { title: "2. Understanding Charts", items: ["Candlestick formations", "Support and resistance", "Market trends and price movements", "Timeframes and chart analysis", "TradingView introduction"] },
  { title: "3. Technical Analysis", items: ["Trend identification", "Breakouts and breakdowns", "Retests and rejection zones", "Moving averages", "RSI and momentum indicators", "Volume analysis", "Market structure"] },
  { title: "4. Trading Strategies", items: ["Opening Range Breakout (ORB)", "Breakout and retest strategies", "Support and resistance trading", "Trend-following approaches", "Entry and exit planning", "Strategy testing and evaluation"] },
  { title: "5. Risk Management", items: ["Understanding risk versus reward", "Stop-loss and take-profit planning", "Position sizing", "Leverage and margin risks", "Capital preservation", "Trading journals and performance tracking"] },
  { title: "6. Trading Psychology", items: ["Emotional discipline", "Fear and greed", "Patience and consistency", "Avoiding revenge trading", "Managing losing trades", "Developing a trading routine"] },
  { title: "7. Practical Trading Workshop", items: ["Live chart demonstrations", "Market scenario analysis", "Paper trading and simulated exercises", "Backtesting trading strategies", "Trade reviews", "Developing a personal trading plan"] },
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

const areas = [
  "Cryptocurrency market fundamentals","Technical analysis and price action","Candlestick patterns","EMA and RSI indicators",
  "Market structure and trend identification","15-Minute ORB strategy","Five-minute breakout and retest confirmation",
  "Risk management and position sizing","Trading psychology","TradingView and trading journals",
];

const faqs = [
  { q: "Is this trading course for beginners?", a: "Yes. The programme is designed for complete beginners and also for learners who have some experience and want structured trading education." },
  { q: "Do I need to trade with real money?", a: "No. Students are not required to trade with real money as part of learning. The programme includes paper trading and simulated exercises." },
  { q: "Does this course guarantee profits?", a: "No. This is an educational programme, not a guarantee of trading profits or investment returns. The focus is on knowledge, discipline, risk management, and responsible decision-making." },
  { q: "What markets are covered?", a: "The programme covers financial market fundamentals including cryptocurrency, Forex, and stock indices, with practical chart analysis and strategy development." },
  { q: "How do I enroll or buy the course?", a: "Click Enroll / Enquire to contact us on WhatsApp or email. We?ll share the schedule, fee, and next steps." },
  { q: "Will I learn TradingView and chart analysis?", a: "Yes. The curriculum includes chart reading, candlestick formations, TradingView introduction, indicators, market structure, and practical analysis." },
  { q: "Is there practical training?", a: "Yes. The workshop includes live chart demonstrations, market scenario analysis, paper trading, backtesting, trade reviews, and building a personal trading plan." },
  { q: "Who is the instructor?", a: "The programme is led by Elizabeth C.J. Walker, Founder & Lead Trading Instructor at Eliza Academy, specialising in practical trading education and technical chart analysis." },
];

const plans = [
  { name: "Starter", badge: "Best for beginners", price: "Contact for fee", points: ["Full curriculum access", "Structured lessons", "Chart analysis basics", "Risk management foundation", "Paper trading guidance"], cta: "Ask about Starter" },
  { name: "Pro Trader", badge: "Most popular", price: "Contact for fee", points: ["Everything in Starter", "Strategy workshops", "Live chart demonstrations", "Backtesting practice", "Personal trading plan review"], cta: "Ask about Pro", featured: true },
  { name: "Mentorship", badge: "Guided support", price: "Contact for fee", points: ["Everything in Pro", "More guided feedback", "Trade review support", "Discipline & routine coaching", "Enrollment guidance on WhatsApp"], cta: "Ask about Mentorship" },
];

export default function Home() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      description: SITE.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.name,
      url: SITE.url,
      inLanguage: "en",
      potentialAction: { "@type": "ContactAction", target: SITE.whatsapp, name: "Enroll or enquire" },
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: "Trading & Financial Markets Programme",
      description: SITE.description,
      provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
      instructor: { "@type": "Person", name: "Elizabeth C.J. Walker", jobTitle: "Founder & Lead Trading Instructor" },
      educationalLevel: "Beginner to Intermediate",
      inLanguage: "en",
      url: SITE.url,
      teaches: ["Technical analysis","Risk management","Trading psychology","Cryptocurrency market fundamentals","Forex basics","Stock indices basics","TradingView chart analysis"],
      hasCourseInstance: { "@type": "CourseInstance", courseMode: ["online","onsite"], name: "Eliza Academy Trading Programme" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }],
    },
  ];

  return (
    <main>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}

      <header className="border-b border-white/10 bg-slate-950/85 sticky top-0 z-40 backdrop-blur">
        <div className="container-shell h-16 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center">EA</div>
            <div>
              <div className="font-bold leading-none">Eliza Academy</div>
              <div className="text-[11px] text-slate-400">Trading & Financial Markets</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-5 text-sm text-slate-300">
            <a href="#program" className="hover:text-white">Curriculum</a>
            <a href="#pricing" className="hover:text-white">Plans</a>
            <a href="#instructor" className="hover:text-white">Instructor</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <a href={SITE.whatsapp} className="btn-primary !px-4 !py-2.5">Enroll / Enquire</a>
        </div>
      </header>

      <section id="home" className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.18),transparent_45%),radial-gradient(circle_at_right,rgba(56,189,248,0.12),transparent_35%)]" />
        <div className="container-shell relative grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-300 mb-5">Trading course for beginners to intermediate</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Learn Trading & <span className="text-amber-300">Financial Markets</span> the Right Way
            </h1>
            <p className="mt-5 text-lg text-slate-300 max-w-2xl">Develop the knowledge. Build the discipline. Understand the markets.</p>
            <p className="mt-4 text-slate-300 max-w-2xl leading-relaxed">
              Eliza Academy's Trading & Financial Markets Programme teaches crypto, Forex and stock index basics, technical analysis, risk management, and trading psychology through practical chart lessons.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SITE.whatsapp} className="btn-primary">Enroll Now / Ask on WhatsApp</a>
              <a href="#pricing" className="btn-outline">See Plans</a>
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              {["Beginner-friendly", "Practical chart analysis", "No real money required"].map((t) => (
                <div key={t} className="card px-4 py-3 text-slate-200">{t}</div>
              ))}
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <p className="text-sm font-semibold text-amber-300 mb-3">Why students join</p>
            <ul className="space-y-3 text-slate-200">
              {["Understand how markets actually work", "Learn technical analysis & chart reading", "Build risk management discipline", "Practice with paper trading (no real money)", "Create a personal trading plan"].map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-amber-400 shrink-0" /><span>{x}</span></li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-100">
              <strong>Important:</strong> Educational programme only. No guarantee of trading profits or investment returns.
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 border-y border-white/10 bg-white/[0.02]">
        <div className="container-shell grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[["7", "Core modules"], ["Practical", "Chart workshops"], ["Beginner", "Friendly start"], ["Risk-first", "Trading approach"]].map(([a,b]) => (
            <div key={b} className="p-4"><div className="text-2xl font-extrabold text-amber-300">{a}</div><div className="text-sm text-slate-400 mt-1">{b}</div></div>
          ))}
        </div>
      </section>

      <section id="program" className="section border-t border-white/10 bg-slate-900/40">
        <div className="container-shell">
          <p className="text-sm font-semibold text-amber-300 mb-2">Curriculum</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">What You Will Learn</h2>
          <p className="muted max-w-3xl mb-10">A structured trading curriculum covering market foundations, charts, technical analysis, strategies, risk management, psychology, and practical workshop exercises.</p>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {modules.map((m) => (
              <div key={m.title} className="card p-6">
                <h3 className="font-semibold text-lg mb-4 text-white">{m.title}</h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  {m.items.map((it) => <li key={it} className="flex gap-2"><span className="text-amber-400">?</span><span>{it}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section border-t border-white/10">
        <div className="container-shell">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-sm font-semibold text-amber-300 mb-2">Plans & Enrollment</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Choose the right learning plan</h2>
            <p className="muted">Simple options for beginners and serious learners. Contact us for current fee, schedule, and availability.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((p) => (
              <div key={p.name} className={`card p-7 ${p.featured ? "border-amber-400/40 bg-amber-400/5 shadow-lg shadow-amber-900/10" : ""}`}>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-slate-200">{p.badge}</span>
                </div>
                <div className="text-2xl font-extrabold text-amber-300 mb-5">{p.price}</div>
                <ul className="space-y-2 text-sm text-slate-300 mb-6">
                  {p.points.map((pt) => <li key={pt} className="flex gap-2"><span className="text-amber-400">?</span><span>{pt}</span></li>)}
                </ul>
                <a href={SITE.whatsapp} className={p.featured ? "btn-primary w-full" : "btn-outline w-full"}>{p.cta}</a>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-5 text-center">Educational programme only. No profit guarantees. No real-money trading required.</p>
        </div>
      </section>

      <section className="section border-t border-white/10 bg-slate-900/40">
        <div className="container-shell grid lg:grid-cols-2 gap-8">
          <div className="card p-7">
            <p className="text-sm font-semibold text-amber-300 mb-2">Who Is This Programme For?</p>
            <h2 className="text-3xl font-bold mb-5">Built for beginners to improving traders</h2>
            <ul className="space-y-3 text-slate-300">
              {whoFor.map((x) => <li key={x} className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-amber-400 shrink-0" /><span>{x}</span></li>)}
            </ul>
          </div>
          <div className="card p-7">
            <p className="text-sm font-semibold text-amber-300 mb-2">How Enrollment Works</p>
            <h2 className="text-3xl font-bold mb-5">Simple steps to get started</h2>
            <ol className="space-y-4 text-slate-300">
              {[
                ["Message us", "Contact us on WhatsApp or email and tell us your level (beginner/intermediate)."],
                ["Get plan details", "We share schedule, fee, and the right plan for you."],
                ["Start learning", "Join structured lessons, workshops, and paper-trading practice."],
              ].map((s, i) => (
                <li key={s[0]} className="flex gap-4">
                  <span className="h-8 w-8 rounded-full bg-amber-400/15 text-amber-300 flex items-center justify-center font-bold shrink-0">{i+1}</span>
                  <div><div className="font-semibold text-white">{s[0]}</div><div className="text-sm mt-1">{s[1]}</div></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="outcomes" className="section border-t border-white/10">
        <div className="container-shell">
          <p className="text-sm font-semibold text-amber-300 mb-2">Course Outcome</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">What you should be able to do after the programme</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {outcomes.map((o) => (
              <div key={o} className="card p-5 text-sm text-slate-200">
                <div className="mb-3 h-8 w-8 rounded-lg bg-amber-400/15 text-amber-300 flex items-center justify-center font-bold">?</div>
                {o}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="instructor" className="section border-t border-white/10 bg-slate-900/40">
        <div className="container-shell grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
          <div className="card p-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center text-2xl font-extrabold mb-5">EW</div>
            <p className="text-sm text-amber-300 font-semibold">Meet Your Trading Instructor</p>
            <h2 className="text-3xl font-bold mt-2">Elizabeth C.J. Walker</h2>
            <p className="text-slate-300 mt-2">Founder & Lead Trading Instructor - Eliza Academy</p>
            <p className="text-slate-300 mt-5 leading-relaxed">
              Elizabeth specialises in practical trading education, technical chart analysis and structured trading strategies. Her trading education focuses on cryptocurrency markets, price action, market structure, technical indicators, breakout and retest strategies, and the 15-Minute Opening Range Breakout (ORB) methodology.
            </p>
            <p className="text-slate-300 mt-4 leading-relaxed">
              Through practical demonstrations, structured lessons and simulated trading exercises, she aims to help students understand financial markets, develop analytical skills and establish disciplined trading habits.
            </p>
          </div>
          <div className="space-y-5">
            <div className="card p-7">
              <h3 className="text-xl font-semibold mb-4">Areas of Instruction</h3>
              <div className="flex flex-wrap gap-2">
                {areas.map((a) => <span key={a} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200">{a}</span>)}
              </div>
            </div>
            <div className="card p-7 border-amber-400/20">
              <h3 className="text-xl font-semibold mb-3 text-amber-200">Teaching philosophy</h3>
              <ul className="space-y-2 text-slate-200">
                <li>Understand the market before risking capital.</li>
                <li>Develop a strategy before executing a trade.</li>
                <li>Protect your capital before pursuing returns.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section border-t border-white/10">
        <div className="container-shell max-w-4xl">
          <p className="text-sm font-semibold text-amber-300 mb-2">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">Frequently asked questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="card p-5 group">
                <summary className="cursor-pointer font-medium text-white list-none flex items-center justify-between gap-4">
                  <span>{f.q}</span><span className="text-amber-300 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="mt-3 text-slate-300 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10 bg-slate-900/40">
        <div className="container-shell">
          <div className="card p-8 sm:p-10 bg-gradient-to-r from-amber-400/10 to-sky-400/10 border-amber-400/20 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to start your trading education?</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-8">Join Eliza Academy's Trading & Financial Markets Programme. Message us for the latest fee, schedule, and enrollment details.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={SITE.whatsapp} className="btn-primary">Enroll on WhatsApp</a>
              <a href={`mailto:${SITE.email}`} className="btn-outline">Email Us</a>
            </div>
            <p className="text-xs text-slate-400 mt-5">Educational programme only. No guarantee of trading profits or investment returns.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10">
        <div className="container-shell flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-400">
          <div>
            <div className="font-semibold text-white">Eliza Academy</div>
            <div>Trading & Financial Markets Programme</div>
          </div>
          <div>? {new Date().getFullYear()} Eliza Academy. Educational purposes only.</div>
        </div>
      </footer>
    </main>
  );
}
