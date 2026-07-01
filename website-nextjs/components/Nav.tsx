"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { site } from "@/lib/site";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={"fixed inset-x-0 top-0 z-[100] transition " + (scrolled ? "border-b border-white/10 bg-bg/60 backdrop-blur-xl" : "border-b border-transparent")}>
      <div className="container-x flex h-[72px] items-center justify-between">
        <a href="/#top" className="flex items-center gap-3">
          <Image src="/assets/parklane-coin.png" alt={site.name} width={36} height={36} />
          <span className="font-display text-lg font-bold tracking-[0.22em]">PARKLANE</span>
        </a>
        <nav className="hidden gap-9 lg:flex">
          {site.nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-muted transition hover:text-ink">{n.label}</a>
          ))}
        </nav>
        <a href={site.links.app} className="btn btn-gold hidden sm:inline-flex">Launch App</a>
      </div>
    </header>
  );
}
