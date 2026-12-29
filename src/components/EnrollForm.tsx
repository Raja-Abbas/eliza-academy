"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon, CheckIcon } from "@/components/icons";

const OPTIONS = [
  "Level 1 - Trading Fundamentals (Rs. 8,000)",
  "Level 2 - Technical Analysis (Rs. 15,000)",
  "Level 3 - Advanced Trading (Rs. 20,000)",
  "Complete Trading Programme (All Levels) - Rs. 38,000",
  "Not sure yet (need guidance)",
];

function planToOption(plan: string | null) {
  if (!plan) return null;
  const p = plan.toLowerCase();
  if (p.includes("level-1") || p.includes("fundamental")) return OPTIONS[0];
  if (p.includes("level-2") || p.includes("technical")) return OPTIONS[1];
  if (p.includes("level-3") || p.includes("advanced")) return OPTIONS[2];
  if (p.includes("complete") || p.includes("all")) return OPTIONS[3];
  return null;
}

export default function EnrollForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [level, setLevel] = useState("Complete Trading Programme (All Levels) - Rs. 38,000");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selected = planToOption(params.get("plan"));
    if (selected) setLevel(selected);
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Hello Eliza Academy, I want to enroll / ask a question.",
      "",
      "Name: " + (name || "-"),
      "Phone: " + (phone || "-"),
      "Interested in: " + level,
      "Question/Details: " + (message || "-"),
      "",
      "Please share the schedule, fee details, and next steps."
    ];
    const base = "https://wa.me/923160539959";
    const url = base + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const input = "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10";

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-4">
      <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
        <p className="text-xs font-semibold text-amber-200 mb-1">Selected interest</p>
        <p className="text-sm text-slate-200">{level}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Your name</label>
          <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Phone / WhatsApp number</label>
          <input className={input} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03xx xxxxxxx" required />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">Interested in</label>
        <select className={input} value={level} onChange={(e) => setLevel(e.target.value)}>
          {OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">Your question / details</label>
        <textarea className={input + " min-h-[120px] resize-y"} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your question, city, preferred timing, or any details..." />
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" className="btn-primary gap-2"><WhatsAppIcon className="w-5 h-5" /> Send details on WhatsApp</button>
        <p className="text-xs text-slate-400 max-w-xs">Opens WhatsApp in a new tab with your selected course and details pre-filled. No data is stored on this website.</p>
      </div>
    </form>
  );
}
