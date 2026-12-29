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
  "Cryptocurrency market fundamentals",
  "Technical analysis and price action",
  "Candlestick patterns",
  "EMA and RSI indicators",
  "Market structure and trend identification",
  "15-Minute ORB strategy",
  "Five-minute breakout and retest confirmation",
  "Risk management and position sizing",
  "Trading psychology",
  "TradingView and trading journals",
];

const faqs = [
  { q: "Is this programme for beginners?", a: "Yes. The programme is designed for complete beginners as well as learners who already have some trading experience and want a structured approach." },
  { q: "Do I need to trade with real money?", a: "No. Students are not required to trade with real money as part of their learning. The programme includes paper trading and simulated exercises." },
  { q: "Does this programme guarantee profits?", a: "No. This is an educational programme, not a guarantee of trading profits or investment returns. The focus is on knowledge, discipline, risk management, and responsible decision-making." },
  { q: "What markets are covered?", a: "The programme introduces financial markets including cryptocurrency, Forex, and stock indices, with practical chart analysis and strategy development." },
  { q: "What tools will I learn?", a: "Students learn chart reading, TradingView basics, technical indicators, journaling, and strategy testing methods used in practical trading education." },
];

export default function Home() {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Trading & Financial Markets Programme",
    description: SITE.description,
    provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
    instructor: { "@type": "Person", name: "Elizabeth C.J. Walker", jobTitle: "Founder & Lead Trading Instructor" },
    educationalLevel: "Beginner to Intermediate",
    inLanguage: "en",
    url: SITE.url,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <header className="border-b border-white/10 bg-slate-950/80 sticky top-0 z-40 backdrop-blur">
        <div className="container-shell h-16 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center">EA</div>
            <div>
              <div className="font-bold leading-none">Eliza Academy</div>
              <div className="text-[11px] text-slate-400">Trading & Financial Markets</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-5 text-sm text-slate-300">
            <a href="#program" className="hover:text-white">Program</a>
            <a href="#instructor" className="hover:text-white">Instructor</a>
            <a href="#outcomes" className="hover:text-white">Outcomes</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <a href={SITE.whatsapp} className="btn-primary !px-4 !py-2.5">Enroll / Enquire</a>
        </div>
      </header>

      <section id="home" className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.18),transparent_45%),radial-gradient(circle_at_right,rgba(56,189,248,0.12),transparent_35%)]" />
        <div className="container-shell relative grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-300 mb-5">Educational Trading Programme</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Trading & <span className="text-amber-300">Financial Markets</span>
            </h1>
            <p className="mt-5 text-lg text-slate-300 max-w-2xl">
              Develop the Knowledge. Build the Discipline. Understand the Markets.
            </p>
            <p className="mt-4 text-slate-300 max-w-2xl leading-relaxed">
              Welcome to the Trading & Financial Markets Programme at Eliza Academy. Learn how cryptocurrency, Forex and stock index markets work through structured lessons, practical chart analysis, and guided exercises.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SITE.whatsapp} className="btn-primary">Join the Programme</a>
              <a href="#program" className="btn-outline">View Curriculum</a>
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              {["Beginner-friendly", "Practical chart analysis", "Risk management focus"].map((t) => (
                <div key={t} className="card px-4 py-3 text-slate-200">{t}</div>
              ))}
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <p className="text-sm font-semibold text-amber-300 mb-3">What this programme builds</p>
            <ul className="space-y-3 text-slate-200">
              {["Market understanding", "Technical analysis skills", "Risk management discipline", "Trading psychology & routine", "A personal trading plan"].map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-amber-400 shrink-0" /><span>{x}</span></li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-100">
              <strong>Important:</strong> This is an educational programme, not a guarantee of trading profits or investment returns. Students are not required to trade with real money.
            </div>
          </div>
        </div>
      </section>

      <section id="program" className="section border-t border-white/10 bg-slate-900/40">
        <div className="container-shell">
          <p className="text-sm font-semibold text-amber-300 mb-2">Curriculum</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">What You Will Learn</h2>
          <p className="muted max-w-3xl mb-10">A structured programme covering market foundations, charts, technical analysis, strategies, risk, psychology, and practical workshop exercises.</p>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {modules.map((m) => (
              <div key={m.title} className="card p-6">
                <h3 className="font-semibold text-lg mb-4 text-white">{m.title}</h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  {m.items.map((it) => <li key={it} className="flex gap-2"><span className="text-amber-400">•</span><span>{it}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="container-shell grid lg:grid-cols-2 gap-8">
          <div className="card p-7">
            <p className="text-sm font-semibold text-amber-300 mb-2">Who Is This Programme For?</p>
            <h2 className="text-3xl font-bold mb-5">Built for beginners to improving traders</h2>
            <ul className="space-y-3 text-slate-300">
              {whoFor.map((x) => <li key={x} className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-amber-400 shrink-0" /><span>{x}</span></li>)}
            </ul>
          </div>
          <div className="card p-7">
            <p className="text-sm font-semibold text-amber-300 mb-2">Our Teaching Approach</p>
            <h2 className="text-3xl font-bold mb-5">Practical understanding, not memorising indicators</h2>
            <p className="text-slate-300 leading-relaxed mb-4">At Eliza Academy, we focus on practical understanding rather than memorising indicators.</p>
            <p className="text-slate-300 leading-relaxed mb-4">Students learn to analyse charts, identify potential opportunities, calculate risk and evaluate their trading decisions.</p>
            <p className="text-slate-300 leading-relaxed">The programme prioritises education, discipline and responsible decision-making.</p>
          </div>
        </div>
      </section>

      <section id="outcomes" className="section border-t border-white/10 bg-slate-900/40">
        <div className="container-shell">
          <p className="text-sm font-semibold text-amber-300 mb-2">Course Outcome</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">What you should be able to do after the programme</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {outcomes.map((o) => (
              <div key={o} className="card p-5 text-sm text-slate-200">
                <div className="mb-3 h-8 w-8 rounded-lg bg-amber-400/15 text-amber-300 flex items-center justify-center font-bold">✓</div>
                {o}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-400">This is an educational programme, not a guarantee of trading profits or investment returns.</p>
        </div>
      </section>

      <section id="instructor" className="section border-t border-white/10">
        <div className="container-shell grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
          <div className="card p-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center text-2xl font-extrabold mb-5">EW</div>
            <p className="text-sm text-amber-300 font-semibold">Meet Your Trading Instructor</p>
            <h2 className="text-3xl font-bold mt-2">Elizabeth C.J. Walker</h2>
            <p className="text-slate-300 mt-2">Founder & Lead Trading Instructor – Eliza Academy</p>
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

      <section id="faq" className="section border-t border-white/10 bg-slate-900/40">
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

      <section className="section border-t border-white/10">
        <div className="container-shell">
          <div className="card p-8 sm:p-10 bg-gradient-to-r from-amber-400/10 to-sky-400/10 border-amber-400/20 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to learn the markets the right way?</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-8">Join Eliza Academy’s Trading & Financial Markets Programme and build knowledge, discipline, and a structured trading plan.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={SITE.whatsapp} className="btn-primary">Enquire on WhatsApp</a>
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
          <div>© {new Date().getFullYear()} Eliza Academy. Educational purposes only.</div>
        </div>
      </footer>
    </main>
  );
}
