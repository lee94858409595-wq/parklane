import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import { ecosystem } from "@/lib/site";

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="container-x py-28">
      <SectionHead eyebrow="Ecosystem" title={<>One world, <span className="gold-text">many utilities</span></>} sub="A connected set of products, each engineered to the same premium standard." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ecosystem.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.05}>
            <div className="group glass relative h-full overflow-hidden p-8 transition hover:-translate-y-1 hover:border-gold/30">
              <div className="absolute right-6 top-5 font-mono text-xs text-white/30">0{i + 1}</div>
              <h3 className="font-display text-xl font-semibold">{e.title}</h3>
              <p className="mt-3 text-[15px] text-muted">{e.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
