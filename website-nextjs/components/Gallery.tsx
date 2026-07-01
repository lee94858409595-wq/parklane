import Image from "next/image";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import { gallery } from "@/lib/site";

export default function Gallery() {
  return (
    <section className="container-x py-28">
      <SectionHead eyebrow="Gallery" title={<>The <span className="gold-text">skyline</span>, imagined</>} />
      <div className="grid gap-4 md:grid-cols-3">
        {gallery.map((g, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="group relative h-[440px] overflow-hidden rounded-3xl border border-white/10">
              <Image src={g.src} alt={g.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/85 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">{g.eyebrow}</div>
                <div className="mt-1 font-display text-xl font-semibold">{g.title}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
