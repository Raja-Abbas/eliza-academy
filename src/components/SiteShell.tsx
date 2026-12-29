"use client";
import { SITE } from "@/lib/site";
import { useState } from "react";

export function Header() {
  const [open,setOpen]=useState(false);
  const links = [
    {href:"/courses/",label:"Courses"},
    {href:"/crypto-trading-course/",label:"Crypto"},
    {href:"/forex-trading-course/",label:"Forex"},
    {href:"/technical-analysis-course/",label:"Technical Analysis"},
    {href:"/trading-course-fees-pakistan/",label:"Fees"},
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b14]/85 backdrop-blur-xl">
      <div className="container-shell h-[72px] flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-3">
          <div className="h-12 w-[140px] flex items-center justify-center overflow-hidden">
            <img src="/logo.jpeg" alt="Eliza Academy logo" className="h-full w-full object-contain" />
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-6 text-sm text-slate-300">
          {links.map(l=><a key={l.href} href={l.href} className="hover:text-amber-300 transition">{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="/#enroll" className="btn-primary !px-5 !py-3 hidden sm:inline-flex">Enroll Now</a>
          <button onClick={()=>setOpen(v=>!v)} className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white" aria-label="Menu">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#070b14]/95">
          <div className="container-shell py-4 flex flex-col gap-3 text-sm text-slate-200">
            {links.map(l=><a key={l.href} href={l.href} onClick={()=>setOpen(false)} className="py-2 hover:text-amber-300">{l.label}</a>)}
            <a href="/#enroll" onClick={()=>setOpen(false)} className="btn-primary mt-2">Enroll Now</a>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 bg-[#050912]">
      <div className="container-shell flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="h-11 w-[130px] flex items-center justify-start overflow-hidden">
            <img src="/logo.jpeg" alt="Eliza Academy logo" className="h-full w-full object-contain object-left" />
          </div>
          <div>
            <div className="font-display font-semibold text-white">Eliza Academy</div>
            <div className="text-sm text-slate-400">Trading &amp; Financial Markets Programme</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-slate-400">
          <a href="/" className="hover:text-amber-300 transition">Home</a>
          <a href="/courses/" className="hover:text-amber-300 transition">Courses</a>
          <a href="/trading-course-fees-pakistan/" className="hover:text-amber-300 transition">Fees</a>
          <a href="/#enroll" className="hover:text-amber-300 transition">Enroll</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition">WhatsApp</a>
        </div>
        <div className="text-sm text-slate-500">&copy; {new Date().getFullYear()} Eliza Academy. Educational purposes only.</div>
      </div>
    </footer>
  );
}
