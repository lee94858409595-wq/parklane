import Image from "next/image";
import { site } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--hair)] bg-obsidian/80 py-20 backdrop-blur-xl">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3"><Image src="/assets/parklane-coin.png" alt={site.name} width={32} height={32} /><span className="font-display text-xl">{site.name}</span></div>
            <p className="lead mt-4 max-w-[38ch] text-[15px]">A luxury technology experience — architecture, ownership, and the {site.chain} network in one address.</p>
          </div>
          <div>
            <div className="kicker mb-4">Explore</div>
            {["Architecture", "Tokenomics", "Dashboard", "Roadmap"].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="link-u mb-2 block text-sm text-smoke">{l}</a>)}
          </div>
          <div>
            <div className="kicker mb-4">Network</div>
            <a href={site.links.toml} className="link-u mb-2 block text-sm text-smoke">stellar.toml</a>
            <a href={site.links.whitepaper} className="link-u mb-2 block text-sm text-smoke">Whitepaper</a>
            <a href={site.links.telegram} className="link-u mb-2 block text-sm text-smoke">Telegram</a>
          </div>
        </div>
        <hr className="hair my-12" />
        <p className="mono max-w-[92ch] text-[11px] leading-relaxed text-smoke/70">
          {site.token} is an independent creative project. Nothing here is financial advice or an offer to buy or sell any asset. Not affiliated with or endorsed by any real-world property developer or building; the tower shown is an original design. All figures illustrative. © 2026 {site.name}.
        </p>
      </div>
    </footer>
  );
}
