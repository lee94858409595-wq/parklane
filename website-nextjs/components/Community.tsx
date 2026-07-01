import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { MessageCircle, Send, Mail } from "lucide-react";

export default function Community() {
  const items = [
    { label: "Discord", href: site.links.discord, icon: MessageCircle },
    { label: "Telegram", href: site.links.telegram, icon: Send },
    { label: "X", href: site.links.x, icon: Send },
    { label: "Newsletter", href: "#newsletter", icon: Mail },
  ];
  return (
    <section id="community" className="container-x py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[30px] border border-gold/20 px-7 py-20 text-center"
          style={{ background: "radial-gradient(120% 130% at 50% 0%, rgba(212,175,55,.14), transparent 55%), linear-gradient(180deg,#0c0c10,#060607)" }}>
          <span className="eyebrow">Community</span>
          <h2 className="mt-3 font-display text-[clamp(32px,6vw,64px)] font-extrabold">Join <span className="gold-text">ParkLane</span></h2>
          <p className="mx-auto mt-4 max-w-[54ch] text-[17px] text-muted">Step inside the ecosystem. Be early to the experiments, the drops, and the conversation.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {items.map((it) => (
              <a key={it.label} href={it.href} className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/[0.04] px-6 py-4 font-mono text-[13px] tracking-wide transition hover:-translate-y-1 hover:bg-gold/10">
                <it.icon className="h-[18px] w-[18px] text-gold" aria-hidden /> {it.label}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
