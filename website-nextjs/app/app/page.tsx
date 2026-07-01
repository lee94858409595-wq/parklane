"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import { Wallet, PieChart, Gift, BarChart3, Store, Vote } from "lucide-react";

const tabs = [
  { id: "wallet", label: "Wallet", icon: Wallet },
  { id: "portfolio", label: "Portfolio", icon: PieChart },
  { id: "rewards", label: "Rewards", icon: Gift },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "market", label: "Marketplace", icon: Store },
  { id: "gov", label: "Governance", icon: Vote },
];

export default function AppPreview() {
  const [active, setActive] = useState("portfolio");
  return (
    <main className="min-h-screen pt-28">
      <div className="container-x pb-24">
        <span className="eyebrow">App Preview</span>
        <h1 className="mt-4 font-display text-[clamp(34px,5vw,56px)] font-extrabold">The <span className="gold-text">ParkLane</span> App</h1>
        <p className="mt-4 max-w-[60ch] text-muted">A preview of the in-ecosystem experience — wallet, portfolio, rewards, and governance, all on Stellar. (Interface mock for demonstration.)</p>

        <div className="mt-10 grid gap-4 md:grid-cols-[220px_1fr]">
          <nav className="glass flex flex-row gap-1 overflow-x-auto p-2 md:flex-col">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setActive(t.id)}
                className={"flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition " + (active === t.id ? "bg-gold/15 text-gold-light" : "text-muted hover:text-ink")}>
                <t.icon className="h-4 w-4" aria-hidden /> {t.label}
              </button>
            ))}
          </nav>

          <div className="glass min-h-[460px] p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[["Balance", `48,200 ${site.shortTicker}`], ["Value", "$116,402"], ["24h", "+4.2%"]].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted">{k}</div>
                  <div className="mt-2 font-display text-2xl font-bold">{v}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
              <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-muted">Portfolio Growth</div>
              <svg viewBox="0 0 600 200" className="w-full">
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#d4af37" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polyline fill="none" stroke="#d4af37" strokeWidth="2" points="0,160 80,150 160,120 240,130 320,90 400,100 480,55 560,40 600,30" />
                <polygon fill="url(#g)" points="0,160 80,150 160,120 240,130 320,90 400,100 480,55 560,40 600,30 600,200 0,200" />
              </svg>
            </div>
          </div>
        </div>
        <a href="/" className="btn btn-ghost mt-10">Back to site</a>
      </div>
    </main>
  );
}
