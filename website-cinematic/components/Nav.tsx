"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { site } from "@/lib/site";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => { const on = () => setSolid(scrollY > innerHeight * 0.9); on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on); }, []);
  return (
    <header className={"fixed inset-x-0 top-0 z-[60] transition-all duration-500 " + (solid ? "bg-obsidian/70 backdrop-blur-xl" : "")}>
      <div className="wrap flex h-20 items-center justify-between">
        <a href="/#top" className="flex items-center gap-3">
          <Image src="/assets/parklane-coin.png" alt={site.name} width={30} height={30} />
          <span className="font-display text-lg tracking-wide">{site.name}</span>
        </a>
        <nav className="hidden gap-8 md:flex">
          <a href="#architecture" className="link-u mono text-xs uppercase tracking-widest text-smoke">Architecture</a>
          <a href="#tokenomics" className="link-u mono text-xs uppercase tracking-widest text-smoke">Tokenomics</a>
          <a href="#dashboard" className="link-u mono text-xs uppercase tracking-widest text-smoke">Dashboard</a>
          <a href="#roadmap" className="link-u mono text-xs uppercase tracking-widest text-smoke">Roadmap</a>
        </nav>
        <a href={site.links.app} className="btn btn-line">Launch</a>
      </div>
    </header>
  );
}
