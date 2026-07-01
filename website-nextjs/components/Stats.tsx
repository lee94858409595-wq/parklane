"use client";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/site";

function Counter({ value, prefix = "", suffix = "", fmt }: { value: number; prefix?: string; suffix?: string; fmt: string; }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        let k = 0; const steps = 60;
        const tick = () => { k++; const c = value * (1 - Math.pow(1 - k / steps, 3)); setN(c); if (k < steps) requestAnimationFrame(tick); else setN(value); };
        tick(); io.disconnect();
      }
    }), { threshold: 0.5 });
    io.observe(el); return () => io.disconnect();
  }, [value]);
  const text = fmt === "dec" ? n.toFixed(2) : Math.round(n).toLocaleString();
  return <div ref={ref} className="bg-gradient-to-b from-white to-gold bg-clip-text font-display text-[clamp(26px,3.2vw,40px)] font-bold text-transparent">{prefix}{text}{suffix}</div>;
}

export default function Stats() {
  return (
    <section className="container-x py-20">
      <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] md:grid-cols-3 lg:grid-cols-6">
        {stats.map((s, i) => (
          <div key={i} className="border-b border-l border-white/[0.06] p-8 text-center transition hover:bg-gold/5 [&:nth-child(-n+2)]:border-t-0">
            <Counter value={s.value} prefix={(s as { prefix?: string }).prefix} suffix={s.suffix} fmt={s.fmt} />
            <div className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
