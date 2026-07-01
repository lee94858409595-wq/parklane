import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import { whyStellar } from "@/lib/site";

export default function WhyStellar() {
  return (
    <section id="stellar" className="container-x py-28">
      <SectionHead eyebrow="Why Stellar" title={<>Built on the <span className="gold-text">right rails</span></>} sub="PARKLANE lives on Stellar — engineered for speed, scale, and sustainability." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {whyStellar.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.05}>
            <div className="glass h-full p-8 transition hover:-translate-y-1 hover:border-gold/30">
              <div className="font-mono text-xs tracking-widest text-gold">0{i + 1}</div>
              <h3 className="mt-3 font-display text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-[15px] text-muted">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
