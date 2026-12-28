import type { Kind } from "./projects";

export const skills: { kind: Kind; tools: string[] }[] = [
  {
    kind: "frontend",
    tools: [
      "React",
      "Next.js",
      "Vue",
      "Nuxt",
      "TypeScript",
      "Tailwind CSS",
      "Sass",
      "Vuetify",
      "GSAP",
      "Framer Motion",
      "TanStack Query",
      "Zustand",
      "Pinia",
    ],
  },
  {
    kind: "backend",
    tools: [
      "Node.js",
      "Express",
      "NestJS",
      "REST",
      "GraphQL",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "TypeORM",
      "WebSockets",
      "Redis",
      "Docker",
      "AWS",
    ],
  },
  {
    kind: "web3",
    tools: [
      "Solidity",
      "Hardhat",
      "Foundry",
      "wagmi",
      "viem",
      "Solana web3.js",
      "OpenZeppelin",
      "Chainlink VRF",
      "Sign-In with Ethereum",
      "EIP-712",
    ],
  },
  {
    kind: "3d",
    tools: ["three.js", "React Three Fiber", "GLSL shaders", "Theatre.js"],
  },
];

/** Used across all four kinds, so they have no projects of their own to link to. */
export const alsoUsed = [
  "JavaScript",
  "C# and .NET",
  "Yjs",
  "WordPress",
  "Radix UI",
  "Vite",
  "Webpack",
  "Git",
  "CI/CD",
  "Linux servers",
  "Vercel",
  "Netlify",
  "Google Analytics",
  "Figma",
];
