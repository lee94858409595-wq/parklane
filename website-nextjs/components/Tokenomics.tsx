"use client";
import { useEffect, useRef, useState } from "react";
import SectionHead from "@/components/SectionHead";
import { tokenomics, site } from "@/lib/site";

const R = 90, C = 2 * Math.PI * R;

export default function Tokenomics() {
  const ref = useRef<SVGSVGElement>(null);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }), { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, []);
  let acc = 0;
  return (
    <section id="tokenomics" className="container-x py-28">
      <SectionHead eyebrow="Tokenomics" title={<>Designed <span className="gold-text">distribution</span></>} sub={`A fixed supply of ${site.supply} ${site.ticker}, balanced for longevity and community.`} />
      <div className="grid items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative flex items-center justify-center">
          <svg ref={ref} width={280} height={280} viewBox="0 0 280 280" className="-rotate-90">
            {tokenomics.map((t, i) => {
              const seg = (C * t.value) / 100; const rot = (acc / C) * 360; acc += seg;
              return (
                <circle key={i} cx={140} cy={140} r={R} fill="none" stroke={t.color}
                  strokeWidth={active === i ? 30 : 26} strokeDasharray={shown ? `${seg} ${C - seg}` : `0 ${C}`}
                  style={{ transform: `rotate(${rot}deg)`, transformOrigin: "140px 140px", transition: "stroke-dasharray 1.3s cubic-bezier(.2,.7,.2,1), opacity .3s, stroke-width .3s", opacity: active === null || active === i ? 1 : 0.28 }} />
              );
            })}
          </svg>
          <div className="absolute text-center">
            <div className="font-display text-3xl font-bold">{active === null ? "100%" : `${tokenomics[active].value}%`}</div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted">{active === null ? "Allocation" : tokenomics[active].label}</div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {tokenomics.map((t, i) => (
            <div key={i} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}>
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-3 text-[15px]"><span className="h-3 w-3 rounded" style={{ background: t.color }} />{t.label}</span>
                <span className="font-mono text-sm text-gold-light">{t.value}%</span>
              </div>
              <div className="h-[7px] overflow-hidden rounded bg-white/[0.07]">
                <div className="h-full rounded transition-[width] duration-[1300ms] ease-[cubic-bezier(.2,.7,.2,1)]" style={{ width: shown ? `${(t.value * 100) / 35}%` : 0, background: t.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
