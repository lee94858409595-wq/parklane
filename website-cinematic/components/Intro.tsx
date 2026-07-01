"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { site } from "@/lib/site";

export default function Intro() {
  const [gone, setGone] = useState(false);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const on = () => { if (scrollY > innerHeight * 0.35) setGone(true); };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => { if (gone) vid.current?.pause(); }, [gone]);
  return (
    <div className={"fixed inset-0 z-[65] transition-opacity duration-1000 " + (gone ? "pointer-events-none opacity-0" : "opacity-100")} aria-hidden={gone}>
      <video ref={vid} className="h-full w-full object-cover" src="/videos/intro.mp4" autoPlay muted loop playsInline
        onError={(e) => ((e.currentTarget.style.display = "none"))} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 100% at 50% 40%, transparent 40%, rgba(11,11,12,.85))" }} />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <Image src="/assets/parklane-coin.png" alt="" width={72} height={72} className="mb-6 drop-shadow-[0_0_30px_rgba(198,161,91,.4)]" />
        <div className="kicker mb-4">{site.token} · {site.chain}</div>
        <h1 className="display d-lg max-w-[16ch]">Built to be permanent.</h1>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 mono text-[10px] uppercase tracking-[.3em] text-smoke">Scroll to enter</div>
    </div>
  );
}
