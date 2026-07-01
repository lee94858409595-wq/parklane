"use client";
import { useState } from "react";
import Footer from "@/components/Footer";
import { tokenomics, site } from "@/lib/site";

const tabs = [
  { id: "overview", label: "Overview", body: "ParkLane Token (PARKLANE) is a premium blockchain ecosystem on Stellar, inspired by modern architecture and the future of smart cities. This document outlines the vision, technology, token model, and roadmap." },
  { id: "vision", label: "Vision", body: "We believe ownership should feel designed, not transactional. ParkLane brings the precision and ambition of world-class architecture to an open, on-chain ecosystem." },
  { id: "technology", label: "Technology", body: "Built on Stellar for ~5s settlement, sub-cent fees, a native DEX, and energy-efficient consensus. Assets are described via a SEP-1 stellar.toml for transparent, verifiable metadata." },
  { id: "tokenomics", label: "Tokenomics", body: `Fixed supply of ${site.supply} ${site.ticker}, allocated across community, liquidity, treasury, development, marketing, and team.` },
  { id: "roadmap", label: "Roadmap", body: "Four phases: Foundation, Launch, Utility, and Expansion — each unlocking new capabilities for holders and the broader community." },
  { id: "security", label: "Security", body: "ParkLane relies on Stellar's audited, battle-tested infrastructure. Asset metadata is published openly so wallets and explorers can verify the token." },
  { id: "disclaimer", label: "Disclaimer", body: "This is a creative, independent project. Nothing here is financial advice or an offer to buy or sell any asset. Crypto assets carry significant risk." },
];

export default function Whitepaper() {
  const [active, setActive] = useState("overview");
  const tab = tabs.find((t) => t.id === active)!;
  return (
    <main className="pt-28">
      <div className="container-x">
        <span className="eyebrow">Whitepaper</span>
        <h1 className="mt-4 font-display text-[clamp(36px,6vw,68px)] font-extrabold">The <span className="gold-text">ParkLane</span> Paper</h1>
        <div className="mt-10 grid gap-8 md:grid-cols-[240px_1fr]">
          <nav className="flex flex-row flex-wrap gap-2 md:flex-col">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setActive(t.id)}
                className={"rounded-xl px-4 py-3 text-left font-mono text-[13px] tracking-wide transition " + (active === t.id ? "bg-gold/15 text-gold-light" : "text-muted hover:text-ink")}>
                {t.label}
              </button>
            ))}
          </nav>
          <div className="glass min-h-[360px] p-8">
            <h2 className="font-display text-2xl font-semibold">{tab.label}</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">{tab.body}</p>
            {active === "tokenomics" && (
              <div className="mt-8 flex flex-col gap-3">
                {tokenomics.map((t) => (
                  <div key={t.label} className="flex items-center justify-between border-b border-white/[0.07] pb-2 font-mono text-sm">
                    <span className="flex items-center gap-3"><span className="h-3 w-3 rounded" style={{ background: t.color }} />{t.label}</span>
                    <span className="text-gold-light">{t.value}%</span>
                  </div>
                ))}
              </div>
            )}
            <a href="/assets/parklane-whitepaper.pdf" className="btn btn-ghost mt-8">Download PDF</a>
          </div>
        </div>
      </div>
      <div className="mt-24"><Footer /></div>
    </main>
  );
}
