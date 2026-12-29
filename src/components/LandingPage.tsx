import { SITE } from "@/lib/site";
import EnrollForm from "@/components/EnrollForm";
import { Header, Footer } from "@/components/SiteShell";
import { CheckIcon, ArrowRightIcon, ChevronIcon, WhatsAppIcon } from "@/components/icons";

type Faq = { q: string; a: string };
type Point = { title: string; text: string };
type Stat = { value: string; label: string };

export default function LandingPage(props: {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  stats: Stat[];
  points: Point[];
  modulesTitle: string;
  modules: string[];
  forWho: string[];
  faqs: Faq[];
  ctaTitle: string;
  ctaText: string;
  jsonLd: object[];
}) {
  const { eyebrow, title, highlight, description, image, imageAlt, stats, points, modulesTitle, modules, forWho, faqs, ctaTitle, ctaText, jsonLd } = props;
  return (
    <main className="overflow-x-hidden">
      {jsonLd.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <Header />

      <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="glow anim-pulse-glow" style={{width:480,height:480,top:-80,left:-60,background:"rgba(251,191,36,.28)"}} />
        <div className="glow anim-pulse-glow" style={{width:380,height:380,top:120,right:-40,background:"rgba(56,189,248,.22)",animationDelay:"1.5s"}} />
        <div className="container-shell relative">
          <div className="grid lg:grid-cols-2 gap-10 xl:gap-14 items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 mb-6">
                <span className="dot dot-amber" /> {eyebrow}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.8rem] font-extrabold tracking-tight leading-[1.05]">
                {title} <span className="grad-text">{highlight}</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">{description}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#enroll" className="btn-primary text-base">Enroll Now <ArrowRightIcon className="w-4 h-4 ml-2" /></a>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline text-base"><WhatsAppIcon className="w-4 h-4 mr-2" /> WhatsApp Us</a>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                    <div className="stat-value">{s.value}</div>
                    <div className="text-xs text-slate-400 mt-2 leading-snug">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="hero-img-wrap aspect-[4/3]">
                <img src={image} alt={imageAlt} className="img-cover" loading="eager" fetchPriority="high" />
                <div className="absolute left-4 right-4 bottom-4 z-10 card p-4 sm:p-5">
                  <div className="text-xs text-amber-300 font-semibold mb-1">ELIZA ACADEMY</div>
                  <div className="font-display font-bold text-white text-lg">Practical learning. Real skills. Risk-first.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10 bg-[#0a1020]">
        <div className="container-shell">
          <div className="max-w-3xl mb-10">
            <div className="section-kicker">Why this course</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">What makes this <span className="grad-text-warm">worth learning</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {points.map((p) => (
              <div key={p.title} className="card card-hover p-6">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400/20 to-sky-400/20 border border-white/10 flex items-center justify-center text-amber-300 mb-4"><CheckIcon className="w-5 h-5" /></div>
                <h3 className="font-display text-xl font-semibold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="container-shell grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="section-kicker">What you'll learn</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">{modulesTitle}</h2>
            <ul className="space-y-3">
              {modules.map((m) => (
                <li key={m} className="flex gap-3 text-slate-200"><span className="text-amber-400 mt-0.5"><ChevronIcon className="w-4 h-4" /></span><span>{m}</span></li>
              ))}
            </ul>
          </div>
          <div className="card p-8">
            <div className="section-kicker">Who this is for</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-5">A good fit if you want to...</h2>
            <ul className="space-y-4">
              {forWho.map((x, i) => (
                <li key={x} className="flex gap-4 items-start">
                  <span className="mt-0.5 h-8 w-8 rounded-lg bg-gradient-to-br from-amber-400/20 to-sky-400/20 border border-white/10 flex items-center justify-center text-amber-300 text-sm font-bold shrink-0">{i+1}</span>
                  <span className="pt-1 text-slate-300">{x}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 mt-6">Educational programme only. No guarantee of trading profits or investment returns.</p>
          </div>
        </div>
      </section>

      <section id="enroll" className="section border-t border-white/10 bg-[#0a1020]">
        <div className="container-shell grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="section-kicker">Enroll now</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">{ctaTitle}</h2>
            <p className="muted text-lg leading-relaxed mb-6">{ctaText}</p>
            <div className="card p-6 space-y-4">
              <div className="flex gap-3"><span className="text-emerald-400 mt-0.5"><CheckIcon className="w-4 h-4" /></span><span className="text-slate-200">Pakistan-wide online classes & WhatsApp support</span></div>
              <div className="flex gap-3"><span className="text-emerald-400 mt-0.5"><CheckIcon className="w-4 h-4" /></span><span className="text-slate-200">Beginner to advanced structured levels</span></div>
              <div className="flex gap-3"><span className="text-emerald-400 mt-0.5"><CheckIcon className="w-4 h-4" /></span><span className="text-slate-200">Demo/paper trading practice (no real money required)</span></div>
              <div className="flex gap-3"><span className="text-emerald-400 mt-0.5"><CheckIcon className="w-4 h-4" /></span><span className="text-slate-200">Clear fee structure in PKR</span></div>
            </div>
          </div>
          <div>
            <EnrollForm />
            <p className="text-xs text-slate-400 mt-3">Tip: the form opens WhatsApp with your selected course and details so we know exactly what you want.</p>
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="container-shell max-w-4xl">
          <div className="text-center mb-10">
            <div className="section-kicker justify-center before:hidden"><span className="inline-block w-7 h-[2px] rounded-full bg-gradient-to-r from-amber-400 to-sky-400 mr-2" />FAQ<span className="inline-block w-7 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-violet-400 ml-2" /></div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">Frequently asked <span className="grad-text">questions</span></h2>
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

      <Footer />
    </main>
  );
}
