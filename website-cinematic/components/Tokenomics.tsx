"use client";
import { useEffect, useRef, useState } from "react";
import { tokenomics, site } from "@/lib/site";
const R = 82, C = 2 * Math.PI * R;
export default function Tokenomics() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false); const [hi, setHi] = useState<number | null>(null);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { setOn(true); io.disconnect(); } }), { threshold: 0.4 }); io.observe(el); return () => io.disconnect(); }, []);
  let acc = 0;
  return (
    <section id="tokenomics" ref={ref} className="relative flex min-h-screen items-center py-32">
      <div className="wrap grid w-full items-center gap-16 md:grid-cols-2">
        <div>
          <div className="mb-6 flex items-center gap-4"><span className="mono text-xs text-gold">04</span><span className="hair w-16" /><span className="kicker">Tokenomics</span></div>
          <h2 className="display d-lg">A fixed<br />supply.</h2>
          <p className="lead mt-6">{site.supply} {site.ticker}. Distributed with intent — weighted to the community, secured for the long term.</p>
          <div className="mt-10 flex flex-col">
            {tokenomics.map((t, i) => (
              <div key={i} onMouseEnter={() => setHi(i)} onMouseLeave={() => setHi(null)}
                className="flex items-center justify-between border-t border-[var(--hair)] py-4 transition-colors"
                style={{ color: hi === null || hi === i ? "var(--bone)" : "var(--smoke)" }}>
                <span className="flex items-center gap-3"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: t.color }} />{t.label}</span>
                <span className="mono text-sm">{t.value}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative">
            <svg width="260" height="260" viewBox="0 0 220 220" className="-rotate-90">
              {tokenomics.map((t, i) => { const seg = C * t.value / 100; const rot = acc / C * 360; acc += seg;
                return <circle key={i} cx="110" cy="110" r={R} fill="none" stroke={t.color} strokeWidth={hi === i ? 22 : 16}
                  strokeDasharray={on ? `${seg} ${C - seg}` : `0 ${C}`}
                  style={{ transform: `rotate(${rot}deg)`, transformOrigin: "110px 110px", transition: "stroke-dasharray 1.2s var(--ease), stroke-width .3s, opacity .3s", opacity: hi === null || hi === i ? 1 : 0.3 }} />; })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="display d-md">{hi === null ? "100" : tokenomics[hi].value}<span className="text-gold">%</span></div>
              <div className="kicker mt-1">{hi === null ? "Allocated" : tokenomics[hi].label}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
