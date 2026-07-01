"use client";
import { useState } from "react";
import { dashTabs, site } from "@/lib/site";
export default function Dashboard() {
  const [tab, setTab] = useState("Portfolio");
  return (
    <section id="dashboard" className="relative flex min-h-screen items-center py-32">
      <div className="wrap w-full">
        <div className="mb-8 flex items-center gap-4"><span className="mono text-xs text-gold">05</span><span className="hair w-16" /><span className="kicker">Dashboard</span></div>
        <h2 className="display d-lg mb-10">Command of<br />the asset.</h2>
        <div className="card overflow-hidden">
          <div className="flex flex-wrap gap-1 border-b border-[var(--hair)] p-2">
            {dashTabs.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={"mono px-4 py-2 text-xs uppercase tracking-widest transition " + (tab === t ? "text-gold" : "text-smoke hover:text-bone")}>{t}</button>
            ))}
          </div>
          <div className="grid gap-6 p-6 md:grid-cols-3">
            {[["Balance", `48,200 ${site.ticker}`], ["Est. Value", "$116,402"], ["24h", "+4.2%"]].map(([k, v]) => (
              <div key={k} className="border border-[var(--hair)] p-5">
                <div className="kicker">{k}</div>
                <div className="display d-md mt-2">{v}</div>
              </div>
            ))}
          </div>
          <div className="border-t border-[var(--hair)] p-6">
            <div className="kicker mb-4">{tab} · Growth</div>
            <svg viewBox="0 0 800 220" className="w-full">
              <defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c6a15b" stopOpacity="0.25" /><stop offset="1" stopColor="#c6a15b" stopOpacity="0" /></linearGradient></defs>
              <polyline fill="none" stroke="#c6a15b" strokeWidth="1.5" points="0,180 100,168 200,140 300,150 400,100 500,116 600,60 700,44 800,30" />
              <polygon fill="url(#dg)" points="0,180 100,168 200,140 300,150 400,100 500,116 600,60 700,44 800,30 800,220 0,220" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
