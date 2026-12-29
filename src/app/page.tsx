import { SITE } from "@/lib/site";

const modules = [
  { title: "1. Introduction to Financial Markets", icon: "01", color: "from-amber-400/20 to-orange-500/10", items: ["Understanding financial markets", "Cryptocurrency, Forex and stock indices", "Exchanges, brokers and trading platforms", "Market participants and liquidity", "Trading terminology and basic concepts"] },
  { title: "2. Understanding Charts", icon: "02", color: "from-sky-400/20 to-cyan-500/10", items: ["Candlestick formations", "Support and resistance", "Market trends and price movements", "Timeframes and chart analysis", "TradingView introduction"] },
  { title: "3. Technical Analysis", icon: "03", color: "from-violet-400/20 to-fuchsia-500/10", items: ["Trend identification", "Breakouts and breakdowns", "Retests and rejection zones", "Moving averages", "RSI and momentum indicators", "Volume analysis", "Market structure"] },
  { title: "4. Trading Strategies", icon: "04", color: "from-emerald-400/20 to-teal-500/10", items: ["Opening Range Breakout (ORB)", "Breakout and retest strategies", "Support and resistance trading", "Trend-following approaches", "Entry and exit planning", "Strategy testing and evaluation"] },
  { title: "5. Risk Management", icon: "05", color: "from-rose-400/20 to-pink-500/10", items: ["Understanding risk versus reward", "Stop-loss and take-profit planning", "Position sizing", "Leverage and margin risks", "Capital preservation", "Trading journals and performance tracking"] },
  { title: "6. Trading Psychology", icon: "06", color: "from-amber-400/20 to-yellow-500/10", items: ["Emotional discipline", "Fear and greed", "Patience and consistency", "Avoiding revenge trading", "Managing losing trades", "Developing a trading routine"] },
  { title: "7. Practical Trading Workshop", icon: "07", color: "from-sky-400/20 to-indigo-500/10", items: ["Live chart demonstrations", "Market scenario analysis", "Paper trading and simulated exercises", "Backtesting trading strategies", "Trade reviews", "Developing a personal trading plan"] },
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
  { q: "How do I enroll or buy the course?", a: "Click Enroll / Enquire to contact us on WhatsApp or email. We'll share the schedule, fee, and next steps." },
  { q: "Will I learn TradingView and chart analysis?", a: "Yes. The curriculum includes chart reading, candlestick formations, TradingView introduction, indicators, market structure, and practical analysis." },
  { q: "Is there practical training?", a: "Yes. The workshop includes live chart demonstrations, market scenario analysis, paper trading, backtesting, trade reviews, and building a personal trading plan." },
  { q: "Who is the instructor?", a: "The programme is led by Elizabeth C.J. Walker, Founder & Lead Trading Instructor at Eliza Academy, specialising in practical trading education and technical chart analysis." },
];

const plans = [
  { name: "Starter", badge: "Best for beginners", price: "Contact for fee", points: ["Full curriculum access", "Structured lessons", "Chart analysis basics", "Risk management foundation", "Paper trading guidance"], cta: "Ask about Starter" },
  { name: "Pro Trader", badge: "Most popular", price: "Contact for fee", points: ["Everything in Starter", "Strategy workshops", "Live chart demonstrations", "Backtesting practice", "Personal trading plan review"], cta: "Ask about Pro", featured: true },
  { name: "Mentorship", badge: "Guided support", price: "Contact for fee", points: ["Everything in Pro", "More guided feedback", "Trade review support", "Discipline & routine coaching", "Enrollment guidance on WhatsApp"], cta: "Ask about Mentorship" },
];

const ticker = ["Crypto", "Forex", "Stock Indices", "Price Action", "Risk Management", "Trading Psychology", "TradingView", "ORB Strategy", "Candlesticks", "Paper Trading"];

const IMGS = {
  hero: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80",
  chart: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1200&q=80",
  laptop: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  mentor: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  market: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80",
};


export default function Home() {
  const schemas = [
    { "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, email: SITE.email, description: SITE.description },
    { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: "en", potentialAction: { "@type": "ContactAction", target: SITE.whatsapp, name: "Enroll or enquire" } },
    { "@context": "https://schema.org", "@type": "Course", name: "Trading & Financial Markets Programme", description: SITE.description, provider: { "@type": "Organization", name: SITE.name, url: SITE.url }, instructor: { "@type": "Person", name: "Elizabeth C.J. Walker", jobTitle: "Founder & Lead Trading Instructor" }, educationalLevel: "Beginner to Intermediate", inLanguage: "en", url: SITE.url, teaches: ["Technical analysis","Risk management","Trading psychology","Cryptocurrency market fundamentals","Forex basics","Stock indices basics","TradingView chart analysis"], hasCourseInstance: { "@type": "CourseInstance", courseMode: ["online","onsite"], name: "Eliza Academy Trading Programme" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }] },
  ];

  return (
    <main className="overflow-x-hidden">
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b14]/75 backdrop-blur-xl">
        <div className="container-shell h-[72px] flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-slate-950 font-extrabold flex items-center justify-center shadow-lg shadow-amber-500/20">EA</div>
            <div>
              <div className="font-display font-bold leading-none text-white tracking-tight text-lg">Eliza Academy</div>
              <div className="text-[11px] text-slate-400 mt-1 tracking-wide">TRADING & FINANCIAL MARKETS</div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-6 text-sm text-slate-300">
            <a href="#program" className="hover:text-amber-300 transition">Curriculum</a>
            <a href="#why" className="hover:text-amber-300 transition">Why Us</a>
            <a href="#pricing" className="hover:text-amber-300 transition">Plans</a>
            <a href="#instructor" className="hover:text-amber-300 transition">Instructor</a>
            <a href="#faq" className="hover:text-amber-300 transition">FAQ</a>
          </nav>
          <a href={SITE.whatsapp} className="btn-primary !px-5 !py-3">Enroll Now</a>
        </div>
      </header>

      <section id="home" className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="glow anim-pulse-glow" style={{width:520,height:520,top:-80,left:-60,background:"rgba(251,191,36,.35)"}} />
        <div className="glow anim-pulse-glow" style={{width:420,height:420,top:120,right:-40,background:"rgba(56,189,248,.28)",animationDelay:"1.5s"}} />
        <div className="glow anim-pulse-glow" style={{width:340,height:340,bottom:0,left:"35%",background:"rgba(167,139,250,.22)",animationDelay:"3s"}} />
        <div className="container-shell relative">
          <div className="grid lg:grid-cols-2 gap-10 xl:gap-14 items-center">
            <div>
              <div className="anim-rise inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 mb-6">
                <span className="dot dot-amber" /> Beginner-friendly trading education &bull; No real money required
              </div>
              <h1 className="anim-rise-d1 font-display text-4xl sm:text-5xl xl:text-[4.2rem] font-extrabold tracking-tight leading-[1.03]">
                Master Trading & <span className="grad-text">Financial Markets</span> with Confidence
              </h1>
              <p className="anim-rise-d2 mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
                Learn crypto, Forex &amp; stock indices through practical chart lessons, real strategy building, and risk-first discipline ? guided by a professional instructor.
              </p>
              <div className="anim-rise-d3 mt-8 flex flex-wrap gap-4">
                <a href={SITE.whatsapp} className="btn-primary text-base">Join the Programme <span aria-hidden="true" className="ml-2">?</span></a>
                <a href="#program" className="btn-outline text-base">Explore Curriculum</a>
              </div>
              <div className="anim-rise-d4 mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
                {["Practical chart analysis","Paper trading included","Risk management focus"].map((t) => (
                  <div key={t} className="flex items-center gap-2"><span className="text-emerald-400">?</span><span>{t}</span></div>
                ))}
              </div>
              <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
                {[["7+","Core modules"],["100%","Practical focus"],["1:1","Guided mindset"]].map(([v,l]) => (
                  <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                    <div className="stat-value">{v}</div>
                    <div className="text-xs text-slate-400 mt-2 leading-snug">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative anim-float2">
              <div className="hero-img-wrap aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
                <img src={IMGS.hero} alt="Trading charts and financial market analysis on screen" className="img-cover" loading="eager" fetchPriority="high" />
                <div className="absolute left-4 right-4 bottom-4 z-10 card p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-amber-300 font-semibold mb-1">LIVE-STYLE LEARNING</div>
                      <div className="font-display font-bold text-white text-lg">Chart Analysis ? Strategy ? Discipline</div>
                    </div>
                    <div className="hidden sm:flex h-12 w-12 rounded-full bg-emerald-400/15 border border-emerald-400/30 items-center justify-center text-emerald-300 text-xl">?</div>
                  </div>
                </div>
              </div>
              <div className="floating-badge anim-float hidden sm:block" style={{top:"6%",right:"-2%"}}>
                <div className="flex items-center gap-3">
                  <span className="dot" />
                  <div>
                    <div className="text-xs text-slate-400">Market focus</div>
                    <div className="font-semibold text-white text-sm">Crypto ? Forex ? Indices</div>
                  </div>
                </div>
              </div>
              <div className="floating-badge anim-float-delay hidden sm:block" style={{bottom:"18%",left:"-4%"}}>
                <div className="flex items-center gap-3">
                  <span className="dot dot-sky" />
                  <div>
                    <div className="text-xs text-slate-400">Learning mode</div>
                    <div className="font-semibold text-white text-sm">Paper Trading Practice</div>
                  </div>
                </div>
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

      <section id="why" className="section relative">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400/10 via-sky-400/10 to-violet-400/10 rounded-[2rem] blur-2xl" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/5]"><img src={IMGS.chart} alt="Candlestick trading chart close up" className="img-cover" loading="lazy" /></div>
                  <div className="card p-5">
                    <div className="text-amber-300 font-display font-bold text-2xl">Risk First</div>
                    <p className="text-sm text-slate-400 mt-2">Protect capital before pursuing returns.</p>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="card p-5 bg-gradient-to-br from-amber-400/10 to-transparent">
                    <div className="text-sky-300 font-display font-bold text-2xl">Real Skills</div>
                    <p className="text-sm text-slate-400 mt-2">Charts, structure, strategy &amp; discipline.</p>
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/5]"><img src={IMGS.laptop} alt="Trading analytics dashboard on laptop" className="img-cover" loading="lazy" /></div>
                </div>
              </div>
            </div>
            <div>
              <div className="section-kicker">Why Eliza Academy</div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight mb-6">A professional trading course built for <span className="grad-text-warm">real understanding</span></h2>
              <p className="muted text-lg leading-relaxed mb-6">Most beginners get lost in random indicators and hype. We teach you a structured way to read markets, manage risk, and make disciplined decisions.</p>
              <div className="space-y-4">
                {[
                  ["Structured curriculum", "From market basics to strategies, risk, psychology and a personal trading plan."],
                  ["Practical & visual learning", "Live chart demonstrations, scenarios, backtesting and paper-trading practice."],
                  ["Education with integrity", "No profit promises, no hype. Just skills, discipline, and responsible decision-making."],
                ].map(([t,d]) => (
                  <div key={t} className="flex gap-4 card p-5 card-hover">
                    <div className="mt-1 h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400/25 to-sky-400/20 border border-white/10 flex items-center justify-center text-amber-300 font-bold shrink-0">?</div>
                    <div><div className="font-semibold text-white font-display text-lg">{t}</div><p className="text-sm text-slate-400 mt-1 leading-relaxed">{d}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="program" className="section relative border-t border-white/10 bg-[#0a1020] overflow-hidden">
        <div className="glow" style={{width:420,height:420,top:40,right:0,background:"rgba(56,189,248,.18)"}} />
        <div className="glow" style={{width:320,height:320,bottom:40,left:0,background:"rgba(251,191,36,.12)"}} />
        <div className="container-shell relative">
          <div className="max-w-3xl mb-12">
            <div className="section-kicker">Curriculum</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-5">What you will <span className="grad-text">learn</span></h2>
            <p className="muted text-lg leading-relaxed">A structured trading curriculum covering market foundations, charts, technical analysis, strategies, risk management, psychology, and practical workshop exercises.</p>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {modules.map((m) => (
              <div key={m.title} className={"card card-hover p-6 bg-gradient-to-br " + m.color}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-11 w-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center font-display font-bold text-amber-300">{m.icon}</div>
                  <h3 className="font-display font-semibold text-lg text-white leading-snug">{m.title.replace(/^\d+\.\s*/, "")}</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {m.items.map((it) => <li key={it} className="flex gap-2.5"><span className="text-amber-400 mt-0.5">?</span><span>{it}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10 relative overflow-hidden">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            <div className="card overflow-hidden relative min-h-[340px]">
              <img src={IMGS.market} alt="Stock market charts and financial data" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/55 to-[#070b14]/10" />
              <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                <div className="section-kicker">Practical approach</div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">Learn by seeing the market</h2>
                <p className="text-slate-200 max-w-xl leading-relaxed">We focus on practical understanding rather than memorising indicators. Analyse charts, identify opportunities, calculate risk, and evaluate your decisions.</p>
              </div>
            </div>
            <div className="card p-8 flex flex-col justify-center">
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
          </div>
        </div>
      </section>

      <section id="pricing" className="section border-t border-white/10 bg-[#0a1020] relative overflow-hidden">
        <div className="glow anim-pulse-glow" style={{width:360,height:360,top:80,left:"20%",background:"rgba(251,191,36,.14)"}} />
        <div className="container-shell relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="section-kicker justify-center before:hidden"><span className="inline-block w-7 h-[2px] rounded-full bg-gradient-to-r from-amber-400 to-sky-400 mr-2" />Plans &amp; Enrollment<span className="inline-block w-7 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-violet-400 ml-2" /></div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">Choose your <span className="grad-text">learning plan</span></h2>
            <p className="muted text-lg">Simple options for beginners and serious learners. Contact us for current fee, schedule, and availability.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {plans.map((p) => (
              <div key={p.name} className={"card card-hover p-7 flex flex-col " + (p.featured ? "border-amber-400/40 bg-gradient-to-b from-amber-400/10 to-white/[0.03] ring-glow relative" : "")}>
                {p.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 text-xs font-extrabold tracking-wide shadow-lg">MOST POPULAR</div>}
                <div className="flex items-center justify-between gap-3 mb-4 mt-1">
                  <h3 className="text-2xl font-display font-bold text-white">{p.name}</h3>
                  <span className="text-[11px] px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/10">{p.badge}</span>
                </div>
                <div className="text-3xl font-extrabold grad-text-warm mb-2">{p.price}</div>
                <p className="text-sm text-slate-400 mb-6">Message us on WhatsApp for details.</p>
                <ul className="space-y-3 text-sm text-slate-200 mb-8 flex-1">
                  {p.points.map((pt) => <li key={pt} className="flex gap-3"><span className="text-emerald-400 mt-0.5">?</span><span>{pt}</span></li>)}
                </ul>
                <a href={SITE.whatsapp} className={p.featured ? "btn-primary w-full" : "btn-outline w-full"}>{p.cta}</a>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-6 text-center">Educational programme only. No profit guarantees. No real-money trading required.</p>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="container-shell grid lg:grid-cols-2 gap-8">
          <div className="card p-8">
            <div className="section-kicker">How enrollment works</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">Simple steps to get started</h2>
            <ol className="space-y-5 text-slate-300">
              {[
                ["Message us", "Contact us on WhatsApp or email and tell us your level (beginner/intermediate)."],
                ["Get plan details", "We share schedule, fee, and the right plan for you."],
                ["Start learning", "Join structured lessons, workshops, and paper-trading practice."],
              ].map((s, i) => (
                <li key={s[0]} className="flex gap-4">
                  <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400/25 to-sky-400/20 border border-white/10 text-amber-300 flex items-center justify-center font-display font-bold shrink-0">{i+1}</span>
                  <div><div className="font-semibold text-white text-lg font-display">{s[0]}</div><div className="text-sm mt-1 text-slate-400 leading-relaxed">{s[1]}</div></div>
                </li>
              ))}
            </ol>
            <a href={SITE.whatsapp} className="btn-primary mt-8">Message on WhatsApp</a>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 relative min-h-[360px]">
            <img src={IMGS.mentor} alt="Students learning and collaborating on a laptop" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/40 to-transparent" />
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
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-400/20 to-sky-400/20 border border-white/10 flex items-center justify-center text-emerald-300 font-bold">?</div>
                  <span className="text-xs text-slate-500 font-display">{"0" + (i + 1)}</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{o}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="instructor" className="section border-t border-white/10 relative overflow-hidden">
        <div className="glow" style={{width:400,height:400,top:60,right:"10%",background:"rgba(167,139,250,.14)"}} />
        <div className="container-shell relative grid lg:grid-cols-[0.95fr_1.05fr] gap-8 items-start">
          <div className="card p-8 sm:p-10 shimmer-border">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-slate-950 flex items-center justify-center text-2xl font-extrabold shadow-lg shadow-amber-500/20 shrink-0">EW</div>
              <div>
                <p className="text-sm text-amber-300 font-semibold">Meet Your Trading Instructor</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1 text-white">Elizabeth C.J. Walker</h2>
                <p className="text-slate-400 mt-2">Founder &amp; Lead Trading Instructor - Eliza Academy</p>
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
              <h3 className="font-display text-xl font-semibold mb-4 text-white">Areas of Instruction</h3>
              <div className="flex flex-wrap gap-2">
                {areas.map((a) => <span key={a} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 hover:border-amber-400/30 hover:bg-amber-400/5 transition">{a}</span>)}
              </div>
            </div>
            <div className="card p-7 border-amber-400/20 bg-gradient-to-br from-amber-400/10 to-transparent">
              <h3 className="font-display text-xl font-semibold mb-4 text-amber-200">Teaching philosophy</h3>
              <ul className="space-y-3 text-slate-200">
                {["Understand the market before risking capital.","Develop a strategy before executing a trade.","Protect your capital before pursuing returns."].map((p) => (
                  <li key={p} className="flex gap-3"><span className="text-amber-400 font-bold">?</span><span>{p}</span></li>
                ))}
              </ul>
            </div>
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

      <section className="section border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMGS.chart} alt="" className="w-full h-full object-cover opacity-20" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/90 to-[#070b14]/70" />
        </div>
        <div className="container-shell relative">
          <div className="max-w-3xl">
            <div className="section-kicker">Start your journey</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-5 leading-tight">Ready to learn trading the <span className="grad-text-warm">professional way</span>?</h2>
            <p className="text-slate-300 text-lg max-w-2xl mb-8 leading-relaxed">Join Eliza Academy's Trading &amp; Financial Markets Programme. Message us for the latest fee, schedule, and enrollment details.</p>
            <div className="flex flex-wrap gap-4">
              <a href={SITE.whatsapp} className="btn-primary text-base">Enroll on WhatsApp</a>
              <a href={"mailto:" + SITE.email} className="btn-outline text-base">Email Us</a>
            </div>
            <p className="text-xs text-slate-400 mt-6">Educational programme only. No guarantee of trading profits or investment returns.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 bg-[#050912]">
        <div className="container-shell flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 text-slate-950 font-extrabold flex items-center justify-center">EA</div>
            <div>
              <div className="font-display font-semibold text-white">Eliza Academy</div>
              <div className="text-sm text-slate-400">Trading &amp; Financial Markets Programme</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-slate-400">
            <a href="#program" className="hover:text-amber-300 transition">Curriculum</a>
            <a href="#pricing" className="hover:text-amber-300 transition">Plans</a>
            <a href="#faq" className="hover:text-amber-300 transition">FAQ</a>
            <a href={SITE.whatsapp} className="hover:text-amber-300 transition">WhatsApp</a>
          </div>
          <div className="text-sm text-slate-500">? {new Date().getFullYear()} Eliza Academy. Educational purposes only.</div>
        </div>
      </footer>
    </main>
  );
}
