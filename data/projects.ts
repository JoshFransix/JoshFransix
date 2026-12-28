export type Kind = "frontend" | "backend" | "web3" | "3d";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Shot {
  /** 16:10 image in public/projects, 1280 x 800. */
  src: string;
  alt: string;
  /** CSS object-position, when the top of the image is not the part to keep. */
  position?: string;
}

export interface FlowStep {
  title: string;
  detail: string;
}

export interface Flow {
  steps: [FlowStep, FlowStep, FlowStep, FlowStep];
  /** Labels on the arrows between steps. A fourth one joins the last step to the first. */
  arrows: [string, string, string] | [string, string, string, string];
}

export interface Project {
  slug: string;
  name: string;
  role?: string;
  kinds: Kind[];
  /** Featured projects get a card, the rest a row. */
  featured?: boolean;
  summary: string;
  built?: string;
  stack: string[];
  links: ProjectLink[];
  shot?: Shot;
  flow?: Flow;
}

export interface OtherProject {
  name: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  shot: Shot;
}

export const kinds: { id: Kind; label: string }[] = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "web3", label: "Web3" },
  { id: "3d", label: "3D" },
];

const repo = (name: string) => `https://github.com/JoshFransix/${name}`;

// Shown in this order.
export const projects: Project[] = [
  {
    slug: "corniehealth",
    name: "CornieHealth",
    role: "Frontend Engineer",
    kinds: ["frontend"],
    featured: true,
    summary:
      "Find a doctor or health service, book the appointment and pay for it.",
    built: "The patient-facing frontend: search, online booking and payments.",
    stack: ["Nuxt", "TypeScript", "Tailwind CSS", "AWS"],
    links: [{ label: "Live", url: "https://corniehealth.com" }],
    shot: {
      src: "/projects/corniehealth.webp",
      alt: "CornieHealth home page with a search for doctors by name and city",
    },
  },
  {
    slug: "pharmflex",
    name: "PharmFlex",
    role: "Senior Frontend Engineer",
    kinds: ["frontend"],
    featured: true,
    summary:
      "Software that runs a pharmacy: sales at the counter, stock and prescriptions. A product by MobDoc'r.",
    built:
      "The frontend of every MobDoc'r product: the pharmacy app, the internal admin, the ambassador portal, an offline stock counting app and the website.",
    stack: ["Next.js", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS"],
    links: [
      { label: "Live", url: "https://pharmflex.mobdocr.com" },
      { label: "Ambassadors", url: "https://ambassador.mobdocr.com" },
      { label: "MobDoc'r", url: "https://mobdocr.com" },
    ],
    shot: {
      src: "/projects/pharmflex.webp",
      alt: "PharmFlex point of sale with two medicines in the cart and the payment options",
    },
  },
  {
    slug: "startdotcom",
    name: "StartDotCom",
    role: "Full-stack Engineer",
    kinds: ["frontend", "backend"],
    featured: true,
    summary:
      "Describe a business and AI sets it up: website, sales, marketing, CRM, finance and automation in one place.",
    built: "Frontend and backend features across the platform, as part of a team.",
    stack: ["Next.js"],
    links: [{ label: "Live", url: "https://startdotcom.ai" }],
    shot: {
      src: "/projects/startdotcom.webp",
      alt: "StartDotCom home page with the headline Start, run, grow your business in minutes",
    },
  },
  {
    slug: "msc-store",
    name: "MSC Store",
    role: "Frontend Engineer",
    kinds: ["frontend"],
    featured: true,
    summary:
      "Online marketplace where pharmacies in Nigeria buy medicines and medical supplies.",
    built: "Frontend features for the marketplace.",
    stack: ["Nuxt"],
    links: [{ label: "Live", url: "https://msc.store/pc/" }],
    shot: {
      src: "/projects/msc-store.webp",
      alt: "MSC Store with a row of top selling medicines, their prices and sellers",
    },
  },
  {
    slug: "letspin",
    name: "Let'spin",
    role: "Full-stack and Solidity",
    kinds: ["frontend", "backend", "web3"],
    featured: true,
    summary:
      "Multiplayer wheel game on an arcade cabinet. Chainlink picks the winner on chain and the contract pays them.",
    built:
      "All three parts: the Solidity contract with refunds and retries, the NestJS indexer with live rooms, and the arcade frontend.",
    stack: ["Solidity", "Chainlink VRF", "NestJS", "PostgreSQL", "React", "wagmi"],
    links: [
      { label: "Live", url: "https://letspin.joshfransix.work" },
      { label: "Frontend", url: repo("letspin-web") },
      { label: "Backend", url: repo("letspin-api") },
      { label: "Contracts", url: repo("letspin-contracts") },
    ],
    shot: {
      src: "/projects/letspin.webp",
      alt: "Let'spin, a pixel art arcade cabinet on a neon rooftop",
    },
    flow: {
      steps: [
        { title: "Players", detail: "fill a room" },
        { title: "Contract", detail: "Solidity, Sepolia" },
        { title: "Chainlink VRF", detail: "random number" },
        { title: "Winner", detail: "paid by the contract" },
      ],
      arrows: ["stake", "ask", "result"],
    },
  },
  {
    slug: "hood-cabals",
    name: "Hood Cabals",
    role: "Full-stack and Web3",
    kinds: ["frontend", "backend", "web3"],
    featured: true,
    summary:
      "Trading bot and site for an NFT community. Holders unlock private rooms and lower fees by signing in with a wallet.",
    built:
      "The Telegram bot, token risk scans, trading on Solana, EVM, TON, Sui and Tron, and the landing site.",
    stack: ["TypeScript", "grammY", "viem", "Solana web3.js", "Nuxt"],
    links: [
      { label: "Live", url: "https://hoodcabals.art" },
      { label: "Telegram bot", url: "https://t.me/HoodCabalsBot" },
    ],
    shot: {
      src: "/projects/hood-cabals.webp",
      alt: "Hood Cabals landing page with a hooded figure in neon green",
    },
    flow: {
      steps: [
        { title: "Holder", detail: "signs with a wallet" },
        { title: "Telegram bot", detail: "counts their NFTs" },
        { title: "Tier", detail: "rooms and lower fees" },
        { title: "Scan and trade", detail: "five kinds of chain" },
      ],
      arrows: ["link", "unlock", "use"],
    },
  },
  {
    slug: "bluledger",
    name: "BluLedger",
    role: "Full-stack Engineer",
    kinds: ["frontend", "backend"],
    featured: true,
    summary:
      "Bookkeeping for organisations: accounts, transactions and running balances.",
    built:
      "Both sides. Multi-tenant API, automatic balance calculation, JWT login with refresh token rotation.",
    stack: ["Next.js", "TanStack Query", "NestJS", "Prisma", "PostgreSQL"],
    links: [
      { label: "Live", url: "https://bluledger.joshfransix.work" },
      { label: "Frontend", url: repo("bluledger") },
      { label: "Backend", url: repo("bluledger-backend") },
    ],
    shot: {
      src: "/projects/bluledger.webp",
      alt: "BluLedger dashboard with revenue, expenses and profit above two charts",
    },
    flow: {
      steps: [
        { title: "Next.js app", detail: "TanStack Query" },
        { title: "NestJS API", detail: "JWT, tenant checks" },
        { title: "Balances", detail: "updated per entry" },
        { title: "PostgreSQL", detail: "through Prisma" },
      ],
      arrows: ["request", "entry", "save"],
    },
  },
  {
    slug: "jotloom",
    name: "JotLoom",
    role: "Full-stack Engineer",
    kinds: ["frontend", "backend"],
    featured: true,
    summary:
      "Notes that work offline, sync between devices and let several people write together.",
    built:
      "Both sides. Offline storage, conflict-free merging, live cursors, share links and version history.",
    stack: ["Nuxt", "Yjs", "NestJS", "PostgreSQL", "Redis", "WebSocket"],
    links: [
      { label: "Live", url: "https://jotloom.joshfransix.work" },
      { label: "Frontend", url: repo("Jotloom") },
      { label: "Backend", url: repo("Jotloom-backend") },
      {
        label: "How it works",
        url: `${repo("Jotloom")}/blob/main/docs/architecture.md`,
      },
    ],
    shot: {
      src: "/projects/jotloom.webp",
      alt: "JotLoom with a shared note open and another person's cursor in the text",
    },
    flow: {
      steps: [
        { title: "Nuxt app", detail: "saves on the device" },
        { title: "NestJS API", detail: "checks access" },
        { title: "PostgreSQL", detail: "every edit, in order" },
        { title: "Live updates", detail: "Redis, WebSocket" },
      ],
      arrows: ["sync", "store", "publish", "merge"],
    },
  },
  {
    slug: "verichain-nexus",
    name: "VeriChain Nexus",
    role: "Full-stack and Solidity",
    kinds: ["frontend", "backend", "web3"],
    featured: true,
    summary:
      "On-chain registry of agents. Every answer can be signed, so anyone can check who wrote it.",
    built:
      "The Sepolia contract, an indexer that recovers from chain reorgs, the request gateway and the web app.",
    stack: ["Solidity", "Hardhat", "Next.js", "viem", "NestJS", "PostgreSQL"],
    links: [
      { label: "Live", url: "https://verichain.joshfransix.work" },
      { label: "Code", url: repo("verichain_nexus") },
    ],
    shot: {
      src: "/projects/verichain-nexus.webp",
      alt: "VeriChain Nexus home page with a glowing ring of linked blocks",
    },
    flow: {
      steps: [
        { title: "Owner", detail: "registers an agent" },
        { title: "AgentRegistry", detail: "Solidity, Sepolia" },
        { title: "NestJS API", detail: "indexer and gateway" },
        { title: "Web app", detail: "checks signatures" },
      ],
      arrows: ["register", "events", "answers"],
    },
  },
  {
    slug: "foundry",
    name: "Foundry",
    role: "Design and build",
    kinds: ["frontend", "backend", "web3", "3d"],
    featured: true,
    summary:
      "Mint an NFT by casting it in bronze. Pick a mould and the crucible pours.",
    built:
      "The contract, the indexer, the 3D workshop, and a pour that lasts as long as the network takes to confirm.",
    stack: ["Solidity", "React Three Fiber", "Theatre.js", "Next.js", "NestJS"],
    links: [
      { label: "Live", url: "https://foundry.joshfransix.work" },
      { label: "Code", url: repo("foundry") },
    ],
    shot: {
      src: "/projects/foundry.webp",
      alt: "Foundry, a dark 3D workshop lit by an open furnace",
    },
    flow: {
      steps: [
        { title: "Wallet", detail: "signs the mint" },
        { title: "Contract", detail: "Base Sepolia" },
        { title: "3D cast", detail: "pours, then stamped" },
        { title: "Shelf", detail: "recent casts" },
      ],
      arrows: ["mint", "confirm", "index"],
    },
  },
  {
    slug: "cone-ten",
    name: "Cone Ten",
    role: "Design and build",
    kinds: ["frontend", "3d"],
    featured: true,
    summary:
      "A pottery studio in the browser. Throw a pot, glaze it, fire it and keep it on a shelf.",
    built:
      "All of it: the clay, the baked room, the browser-made sound and links that carry a pot with no server.",
    stack: ["Next.js", "React Three Fiber", "GLSL", "Theatre.js"],
    links: [
      { label: "Live", url: "https://coneten.joshfransix.work" },
      { label: "Code", url: repo("cone-ten") },
    ],
    shot: {
      src: "/projects/cone-ten.webp",
      alt: "Cone Ten, a 3D pottery studio with a wheel by a window at dusk",
    },
  },
  {
    slug: "resonance",
    name: "Resonance",
    role: "Design and build",
    kinds: ["frontend", "3d"],
    featured: true,
    summary:
      "Product configurator for a pair of headphones: turn them, open them up, change the finish.",
    built:
      "Exploded, wireframe and x-ray views, a live material editor and a part-by-part inspector.",
    stack: ["React Three Fiber", "TypeScript", "GSAP", "Zustand"],
    links: [
      { label: "Live", url: "https://resonancee.vercel.app" },
      { label: "Code", url: repo("resonance") },
    ],
    shot: {
      src: "/projects/resonance.webp",
      alt: "Resonance, silver 3D headphones beside a panel of view and material controls",
    },
  },
  {
    slug: "solana-atlas",
    name: "Solana Atlas",
    role: "Design and build",
    kinds: ["frontend", "web3", "3d"],
    featured: true,
    summary: "The Solana glossary as a 3D map of 1,001 linked terms.",
    built:
      "The force-directed graph, full-text search, and a panel that walks from one term to the next.",
    stack: ["Next.js", "three.js", "TypeScript"],
    links: [
      { label: "Live", url: "https://solana-atlas.vercel.app" },
      { label: "Code", url: repo("solana-atlas") },
    ],
    shot: {
      src: "/projects/solana-atlas.webp",
      alt: "Solana Atlas, a cloud of coloured dots, one for each term",
    },
  },
  {
    slug: "ibloov",
    name: "iBloov",
    role: "Senior Frontend Engineer",
    kinds: ["frontend"],
    featured: true,
    summary:
      "Event and ticketing platform for planners, promoters and attendees.",
    built: "The web frontend, with typed components and AWS delivery.",
    stack: ["Nuxt", "TypeScript", "Tailwind CSS", "Vuetify", "AWS"],
    links: [{ label: "Live", url: "https://app.ibloov.com/explore" }],
    shot: {
      src: "/projects/ibloov.webp",
      alt: "iBloov explore page with a search for events by price and date",
    },
  },
  {
    slug: "cloudenly",
    name: "Cloudenly",
    role: "Frontend Engineer",
    kinds: ["frontend"],
    summary: "HR, payroll and benefits software for businesses.",
    stack: ["Nuxt", "Vuetify", "AWS", "GA4"],
    links: [{ label: "Live", url: "https://cloudenly.com" }],
    shot: { src: "/projects/cloudenly.webp", alt: "Cloudenly home page" },
  },
  {
    slug: "arb-bot",
    name: "Arb Bot",
    role: "Backend",
    kinds: ["backend", "web3"],
    summary:
      "Watches live prices on two perpetuals exchanges and paper trades the gap between them.",
    stack: ["C#", ".NET", "WebSockets", "Hyperliquid", "Aster", "Lighter"],
    links: [{ label: "Code", url: repo("Arb_Bot") }],
    flow: {
      steps: [
        { title: "Live prices", detail: "Aster, Hyperliquid" },
        { title: "Arb Bot", detail: "C#" },
        { title: "Price gap", detail: "wide enough?" },
        { title: "Paired orders", detail: "simulated fills" },
      ],
      arrows: ["prices", "compare", "trade"],
    },
  },
];

export const otherProjects: OtherProject[] = [
  {
    name: "Stake Smart",
    summary:
      "Shows the real chance of winning a combined bet, not just the payout, with live odds.",
    stack: ["React", "TypeScript", "Zustand", "Chart.js"],
    links: [
      { label: "Live", url: "https://stake-smart.vercel.app" },
      { label: "Code", url: repo("stake-smart") },
    ],
    shot: {
      src: "/projects/stake-smart.webp",
      alt: "Stake Smart with live football odds beside the stake and payout",
    },
  },
  {
    name: "Linar Academy",
    summary:
      "Website of a school in Lagos for tech, film and animation, with its courses and blog.",
    stack: ["React", "NestJS", "PostgreSQL"],
    links: [
      { label: "Live", url: "https://linar.ng" },
      { label: "Backend", url: repo("linar-studios-backend") },
    ],
    shot: {
      src: "/projects/linar-academy.webp",
      alt: "Linar Academy home page introducing its School of Media and ICT",
    },
  },
  {
    name: "iBloov flex-it",
    summary:
      "Cash gifts at events by scanning a QR code, with a live leaderboard of who gave.",
    stack: ["Next.js"],
    links: [{ label: "Live", url: "https://flex.ibloov.com" }],
    shot: {
      src: "/projects/ibloov-flex-it.webp",
      alt: "Flex-it home page with a sample leaderboard of event gifts",
    },
  },
];

export const countByKind = (kind: Kind) =>
  projects.filter((project) => project.kinds.includes(kind)).length;
