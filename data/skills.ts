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
