"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

export default function EnrollForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [level, setLevel] = useState("Complete Trading Programme (All Levels)");
  const [message, setMessage] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Hello Eliza Academy, I want to enroll / ask a question.",
      "",
      "Name: " + (name || "-"),
      "Phone: " + (phone || "-"),
      "Interested in: " + level,
      "Question/Details: " + (message || "-"),
    ];
    const url = SITE.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const input = "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10";

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-4">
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
          <option>Level 1 - Trading Fundamentals (Rs. 8,000)</option>
          <option>Level 2 - Technical Analysis (Rs. 15,000)</option>
          <option>Level 3 - Advanced Trading (Rs. 20,000)</option>
          <option>Complete Trading Programme (All Levels) - Rs. 38,000</option>
          <option>Not sure yet (need guidance)</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">Your question / details</label>
        <textarea className={input + " min-h-[120px] resize-y"} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your question, preferred timing, or any details..." />
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" className="btn-primary">Send on WhatsApp</button>
        <p className="text-xs text-slate-400">This will open WhatsApp with your details. No data is stored on this website.</p>
      </div>
    </form>
  );
}
