# ParkLane Token — Complete Package

Everything for ParkLane Token (PARKLANE) on Stellar, in one place.

## What's inside

### 1. website-cinematic/   ★ recommended
The from-zero cinematic redesign. Editorial chapters, a pinned original 3D tower
with a scroll-driven camera, bloom + depth-of-field, your intro video and coin wired in.
Next.js 15 · React 19 · React Three Fiber · Framer Motion · GSAP · Lenis.
→ Deploy: Vercel (import repo, one click) or Railway (Dockerfile included).

### 2. website-nextjs/
The full multi-section site (Hero, Stats, About, Why-Stellar, Tokenomics, Ecosystem,
Roadmap, Gallery, Community, FAQ) plus /whitepaper and /app routes. Also Vercel/Railway ready.

### 3. website-static/
The single-file version as `index.html` (no build step). Drag this folder (or its zip)
onto Netlify and it's live instantly. Includes `.well-known/stellar.toml` + `netlify.toml`.

### 4. token-mint/
Node scripts to issue PARKLANE on Stellar (testnet first): generate keys → issue → lock supply.
See its README. Do testnet before mainnet.

### stellar.toml
Standalone SEP-1 metadata file (code PARKLANE, supply 1,000,000). Host at
https://parklanetoken.io/.well-known/stellar.toml (HTTPS + Access-Control-Allow-Origin: *).

## Add your media
- Your coin (`parklane-coin.png`) and intro video (`intro.mp4`) are already included where used.
- Drop generated original-tower renders into each project's `public/assets/` (or `assets/`)
  using the filenames noted in that project's asset README (e.g. og.jpg, tower-portrait.jpg, gallery-*.jpg).
- The renders you generated live in your Higgsfield account — download and place them; they
  aren't bundled here because they aren't stored in this workspace.

## Deploy cheatsheet
- Cinematic / Next.js site → **Vercel**: push to GitHub → import → Deploy. (Keep package.json at repo root.)
- Static site → **Netlify**: drag `website-static/` (or zip it) onto Netlify.
- Railway (any Next app): Dockerfile + railway.json are included → Deploy from GitHub repo.

## Note on the building
The 3D tower and all generated renders are ORIGINAL designs. The real "One Park Lane"
developer renders are a third party's copyrighted work and are intentionally not included.
Keep marketing honest — no implied affiliation or real-world-asset backing.
Nothing here is financial, legal, or tax advice.
