import Image from "next/image";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="newsletter" className="border-t border-white/10 bg-bg2/60 backdrop-blur-xl">
      <div className="container-x grid gap-10 py-16 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3"><Image src="/assets/parklane-coin.png" alt={site.name} width={34} height={34} /><span className="font-display text-xl font-bold tracking-[0.22em]">PARKLANE</span></div>
          <p className="mt-4 max-w-[38ch] text-sm text-muted">{site.description}</p>
        </div>
        <div>
          <h5 className="mb-4 font-mono text-[11px] uppercase tracking-widest text-gold">Ecosystem</h5>
          {site.nav.map((n) => <a key={n.href} href={n.href} className="mb-[10px] block py-1 text-sm text-muted transition hover:text-ink">{n.label}</a>)}
        </div>
        <div>
          <h5 className="mb-4 font-mono text-[11px] uppercase tracking-widest text-gold">Token</h5>
          <a href={site.links.app} className="mb-[10px] block py-1 text-sm text-muted hover:text-ink">Launch App</a>
          <a href={site.links.whitepaper} className="mb-[10px] block py-1 text-sm text-muted hover:text-ink">Whitepaper</a>
          <a href={site.links.tomlPath} className="mb-[10px] block py-1 text-sm text-muted hover:text-ink">stellar.toml</a>
        </div>
        <div>
          <h5 className="mb-4 font-mono text-[11px] uppercase tracking-widest text-gold">Newsletter</h5>
          <p className="mb-3 text-sm text-muted">Premium updates. No noise.</p>
          <form className="flex gap-2">
            <input type="email" placeholder="you@email.com" aria-label="Email address" autoComplete="email" className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.05] px-4 py-3 text-sm outline-none focus:border-gold" />
            <button type="submit" className="rounded-full bg-gradient-to-b from-gold-light to-gold px-5 font-mono text-xs font-bold text-black">Join</button>
          </form>
        </div>
      </div>
      <div className="container-x flex flex-col gap-3 border-t border-white/[0.07] py-6 font-mono text-[11px] leading-relaxed text-muted/70">
        <div className="flex flex-wrap gap-6"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Disclaimer</a><span>© 2026 {site.name}</span></div>
        <p className="max-w-[92ch]">DISCLAIMER: {site.name} is an independent, creative blockchain project. Nothing here is an offer, solicitation, or recommendation to buy or sell any token, security, or asset. Crypto assets carry significant risk; values can fall as well as rise. Not affiliated with or endorsed by any real-world property developer or building. All figures are illustrative. Not investment, legal, or tax advice.</p>
      </div>
    </footer>
  );
}
