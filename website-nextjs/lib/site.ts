export const site = {
  name: "ParkLane Token",
  ticker: "PARKLANE",
  shortTicker: "PARK",
  supply: "1,000,000",
  chain: "Stellar",
  url: "https://parklanetoken.io",
  tagline: "The Future Starts Here.",
  description:
    "ParkLane Token is a premium blockchain ecosystem built on Stellar, inspired by modern architecture, connected communities, and the future of smart cities.",
  links: {
    buy: "#",
    whitepaper: "/whitepaper",
    app: "/app",
    telegram: "#",
    x: "#",
    discord: "#",
    tomlPath: "/.well-known/stellar.toml",
  },
  nav: [
    { label: "About", href: "/#about" },
    { label: "Stellar", href: "/#stellar" },
    { label: "Tokenomics", href: "/#tokenomics" },
    { label: "Ecosystem", href: "/#ecosystem" },
    { label: "Roadmap", href: "/#roadmap" },
    { label: "Whitepaper", href: "/whitepaper" },
  ],
};

export const stats = [
  { value: 1000000, suffix: "", label: "Total Supply", fmt: "int" },
  { value: 100, suffix: "%", label: "On Stellar", fmt: "int" },
  { value: 5, prefix: "~", suffix: "s", label: "Settlement", fmt: "int" },
  { value: 0.01, prefix: "<$", suffix: "", label: "Network Fee", fmt: "dec" },
  { value: 140, suffix: "+", label: "Countries", fmt: "int" },
  { value: 24, suffix: "/7", label: "Markets", fmt: "int" },
];

export const whyStellar = [
  { title: "Native DEX", body: "Order books and liquidity built into the protocol — trade PARKLANE without leaving the chain." },
  { title: "Fast Settlement", body: "Transactions finalize in roughly five seconds, so ownership moves at the speed of intent." },
  { title: "Low Fees", body: "Fractions of a cent per transaction — micro-ownership becomes genuinely viable." },
  { title: "Global", body: "A borderless network designed for cross-asset, cross-border value from day one." },
  { title: "Energy Efficient", body: "A lightweight consensus model with a fraction of the footprint of proof-of-work." },
  { title: "Security", body: "Battle-tested, audited infrastructure securing real-world value at scale." },
];

export const tokenomics = [
  { label: "Community", value: 35, color: "#D4AF37" },
  { label: "Liquidity", value: 25, color: "#f3e2a6" },
  { label: "Treasury", value: 15, color: "#b8932f" },
  { label: "Development", value: 10, color: "#8a6d2a" },
  { label: "Marketing", value: 10, color: "#6b5a2a" },
  { label: "Team", value: 5, color: "#caa84a" },
];

export const ecosystem = [
  { title: "Marketplace", body: "A curated venue for collectibles and ecosystem assets, settled natively on Stellar." },
  { title: "Governance", body: "Transparent, weighted on-chain voting that puts direction in holders' hands." },
  { title: "Rewards", body: "Structured incentives for the people who build and sustain the culture." },
  { title: "Future Utilities", body: "Open hooks for partners, apps, and experiences yet to come." },
  { title: "Analytics", body: "Live, legible insight into supply, flow, and ecosystem health." },
  { title: "Community", body: "A global audience that values craft, ownership, and being early." },
];

export const roadmap = [
  { phase: "Phase 01", title: "Foundation", items: ["Brand & website", "Community channels", "Stellar asset issuance", "stellar.toml published"] },
  { phase: "Phase 02", title: "Launch", items: ["DEX listing", "Liquidity provisioning", "Marketing campaign", "Strategic partnerships"] },
  { phase: "Phase 03", title: "Utility", items: ["Marketplace beta", "On-chain governance", "Rewards program", "Analytics suite"] },
  { phase: "Phase 04", title: "Expansion", items: ["Exchange listings", "Ecosystem grants", "Global community", "New integrations"] },
];

export const gallery = [
  { src: "/assets/gallery-1.jpg", eyebrow: "Render 01", title: "Future City" },
  { src: "/assets/gallery-2.jpg", eyebrow: "Render 02", title: "Premium Architecture" },
  { src: "/assets/night.jpg", eyebrow: "Render 03", title: "Night Skyline" },
];

export const faqs = [
  { q: "What is ParkLane Token?", a: "ParkLane Token (PARKLANE) is a premium blockchain ecosystem on Stellar, inspired by modern architecture and smart cities. It is a creative, independent project." },
  { q: "Which network is it on?", a: "Stellar — chosen for ~5s settlement, sub-cent fees, a native DEX, and an energy-efficient consensus model." },
  { q: "What is the supply?", a: "A fixed total supply of 1,000,000 PARKLANE, distributed across community, liquidity, treasury, development, marketing, and team." },
  { q: "How is the asset verified?", a: "A SEP-1 stellar.toml published at the project domain describes the asset, issuer, and metadata so wallets and explorers can verify it." },
  { q: "How do I join the community?", a: "Connect on Telegram, X, or Discord, or subscribe to the newsletter from the community section." },
];
