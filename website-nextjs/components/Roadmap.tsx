import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import { roadmap } from "@/lib/site";

export default function Roadmap() {
  return (
    <section id="roadmap" className="container-x py-28">
      <SectionHead eyebrow="Roadmap" title={<>The <span className="gold-text">ascent</span></>} sub="A phased climb — from foundation to global skyline." />
      <div className="relative mt-8">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-gold-deep via-gold to-gold-deep opacity-50 md:block" />
        <div className="grid gap-6 md:grid-cols-2">
          {roadmap.map((p, i) => (
            <Reveal key={i} delay={i * 0.05} className={i % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}>
              <div className="glass p-7 transition hover:border-gold/30">
                <div className="font-mono text-xs tracking-widest text-gold">{p.phase}</div>
                <h3 className="mt-2 font-display text-xl font-semibold">{p.title}</h3>
                <ul className={"mt-3 flex flex-col gap-2 " + (i % 2 === 0 ? "md:items-end" : "")}>
                  {p.items.map((it) => <li key={it} className="text-[14.5px] text-muted">{it}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
