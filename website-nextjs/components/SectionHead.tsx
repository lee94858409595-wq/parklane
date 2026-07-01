import Reveal from "@/components/Reveal";

export default function SectionHead({ eyebrow, title, sub, center = true }: { eyebrow: string; title: React.ReactNode; sub?: string; center?: boolean; }) {
  return (
    <Reveal className={"mb-14 max-w-[760px] " + (center ? "mx-auto text-center" : "")}>
      <div className="eyebrow inline-flex items-center gap-3">
        <span className="h-px w-6 bg-gradient-to-r from-transparent to-gold" />
        {eyebrow}
        <span className="h-px w-6 bg-gradient-to-l from-transparent to-gold" />
      </div>
      <h2 className="mt-4 font-display text-[clamp(30px,5vw,56px)] font-bold leading-[1.04] tracking-tight">{title}</h2>
      {sub && <p className="mt-4 text-[17px] text-muted">{sub}</p>}
    </Reveal>
  );
}
