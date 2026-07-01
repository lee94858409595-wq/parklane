# ParkLane — Cinematic Edition

A luxury, architecture-led experience for **ParkLane Token** on **Stellar**.
The tower is pinned in 3D; the camera moves as you scroll through chapters.

Next.js 15 · React 19 · TypeScript · Tailwind · React Three Fiber · Framer Motion · GSAP · Lenis.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```
Node 20+ recommended.

## What's wired
- **Cinematic postprocessing**: bloom + depth-of-field + vignette on the 3D hero (`components/Experience.tsx`).
- **Intro video**: your `public/videos/intro.mp4` autoplays (muted, looped) and fades into the 3D scene on scroll.
- **Coin**: `public/assets/parklane-coin.png` used in nav, intro, footer, favicon.
- **3D hero**: `components/three/` — an ORIGINAL ParkLane tower, scroll-driven camera (`Rig.tsx`), atmosphere + particles.
- **Chapters**: `lib/site.ts` holds all copy, tokenomics, roadmap. Edit content in one place.
- **Dashboard, Tokenomics, Roadmap**: interactive components.
- **stellar.toml**: `public/.well-known/stellar.toml` (served automatically).

## Design system
Tokens + components live in `app/globals.css` (obsidian / bone / gold, Fraunces display + Inter + JetBrains Mono, film grain, vignette, hairline cards, kinetic type).

## Deploy
- **Vercel** (easiest): import the repo → one click.
- **Railway**: `Dockerfile` + `railway.json` included → Deploy from GitHub repo. Keep `package.json` at repo root.

## Optional (not pre-wired, keeps install clean)
```bash
npm i lottie-react @splinetool/react-spline
```

## Note on the building
The 3D tower is an original design. The real "One Park Lane" renders are a third party's
copyrighted work and are intentionally not included. Keep marketing honest — no implied affiliation.
