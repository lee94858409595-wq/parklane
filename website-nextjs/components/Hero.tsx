"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/lib/site";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const word = { hidden: { opacity: 0, y: 40, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } };

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden text-center">
      <div className="absolute inset-0 z-0" aria-hidden>
        <HeroScene />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden
        style={{ background: "radial-gradient(60% 50% at 50% 78%, rgba(212,175,55,.10), transparent 70%)" }} />
      <div className="container-x relative z-10 max-w-[1000px]">
        <Image src="/assets/parklane-coin.png" alt="" width={84} height={84} className="mx-auto mb-7 drop-shadow-[0_0_30px_rgba(212,175,55,.5)]" priority />
        <div className="eyebrow mb-5">{site.name} · {site.ticker} · Built on {site.chain}</div>
        <motion.h1 initial="hidden" animate="show" transition={{ staggerChildren: 0.12, delayChildren: 0.2 }}
          className="font-display text-[clamp(46px,9vw,118px)] font-extrabold leading-[0.94] tracking-tight">
          {["THE", "FUTURE", "STARTS", "HERE"].map((w, i) => (
            <motion.span key={i} variants={word} transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
              className={"inline-block " + (i > 1 ? "gold-text" : "")}>
              {w}&nbsp;
            </motion.span>
          ))}
        </motion.h1>
        <p className="mx-auto mt-6 max-w-[60ch] text-[clamp(16px,2vw,20px)] text-muted">{site.description}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={site.links.buy} className="btn btn-gold pointer-events-auto">Buy PARKLANE</a>
          <a href={site.links.whitepaper} className="btn btn-ghost pointer-events-auto">Read Whitepaper</a>
          <a href={site.links.app} className="btn btn-ghost pointer-events-auto">Launch App</a>
        </div>
      </div>
      <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">Scroll</div>
    </section>
  );
}
