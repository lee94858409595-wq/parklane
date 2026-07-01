# ParkLane Token — Web3 Site (Next.js 15)

Luxury, architecture-inspired Web3 site for **ParkLane Token (PARKLANE)** on **Stellar**.
Next.js 15 · React 19 · TypeScript · Tailwind · Framer Motion · GSAP · Lenis · React Three Fiber.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

> Requires Node 18.18+ (Node 20 LTS recommended).

## Add your assets

Place files in `public/assets/` (see `public/assets/README.md` for exact names):
- `parklane-coin.png` — your coin logo (used in nav, hero, footer, favicon, OG)
- `tower-portrait.jpg`, `gallery-1.jpg`, `gallery-2.jpg`, `night.jpg`, `panorama.jpg`, `og.jpg`
- `parklane-whitepaper.pdf` for the Download PDF button

The site renders fully without them; image areas simply show empty frames until you add files.

## Structure

```
app/                 App Router pages
  layout.tsx         Metadata, SEO, OG, JSON-LD, fonts, providers
  page.tsx           Home (composes all sections)
  whitepaper/        Interactive whitepaper (tabbed)
  app/               In-ecosystem app preview (/app)
  sitemap.ts robots.ts globals.css
components/           Nav, Hero, Stats, About, WhyStellar, Tokenomics,
                      Ecosystem, Roadmap, Gallery, Community, Faq, Footer,
                      SmoothScroll (Lenis), Cursor, Reveal, SectionHead
components/three/     HeroScene.tsx (React Three Fiber WebGL hero)
lib/site.ts           Single source of truth: copy, stats, tokenomics, roadmap, links
public/assets/        Images & logos    public/.well-known/stellar.toml  SEP-1 metadata
public/models|videos  3D (.glb) and background loops
```

## Edit content
All copy, numbers, links, tokenomics and roadmap live in **`lib/site.ts`** — change them in one place.

## Deploy to Vercel

```bash
npm i -g vercel
vercel            # preview
vercel --prod     # production
```

Or: push to GitHub → import the repo at vercel.com → framework auto-detected (Next.js) → Deploy.
Set your domain to `parklanetoken.io` in Vercel → Settings → Domains.
Ensure `/.well-known/stellar.toml` is reachable (it ships in `public/`); Vercel serves it automatically.

## Optional enhancements (not wired, to keep install clean)
Add when you want them:
```bash
npm i @react-three/drei @react-three/postprocessing   # bloom, DOF, helpers for the 3D hero
npm i @splinetool/react-spline lottie-react            # Spline scenes / Lottie
npx shadcn@latest init                                  # shadcn/ui primitives
```
Aceternity/Magic UI components are copy-in; paste into `components/ui/` as needed.

## Notes
- `prefers-reduced-motion` is respected (Lenis + animations disabled).
- The 3D hero is client-only (`ssr:false`) to avoid SSR/WebGL issues.
- This project was authored without a network build step — run `npm install` then `npm run build`; resolve any version pin you prefer to bump.

## Disclaimer
ParkLane Token is an independent creative project. Nothing here is financial advice or an offer to buy/sell any asset. Not affiliated with or endorsed by any real-world property developer or building.

## Deploy to Railway
A `Dockerfile` + `railway.json` are included, so Railway builds via Docker (no Nixpacks guesswork):
1. Push this repo to GitHub (keep `package.json` at the **repo root** — not nested in a subfolder).
2. Railway → New Project → Deploy from GitHub repo → select it.
3. It runs `npm install → npm run build → next start` on Railway's `$PORT`. Done.

If a build ever fails instantly, the files are nested in a subfolder — set
Railway → Service → Settings → **Root Directory** to the folder containing `package.json`.
