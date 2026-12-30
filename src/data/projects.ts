export type Project = {
  /** Unique id. Lowercase, no spaces. Used as the list key. */
  slug: string;
  title: string;
  description: string;
  tech: string[];
  /** Optional. Path under /public, e.g. "/projects/app.png". A gradient shows when empty. */
  image?: string;
  /** Optional. "cover" fills and crops the card image (default). "contain" shows the whole image. */
  imageFit?: "cover" | "contain";
  /** Optional. The "Live" button is hidden when this is empty. */
  liveUrl?: string;
  /** Optional. The "Code" link is hidden when this is empty. */
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "stablecoin-swap",
    title: "Stablecoin Swap",
    description:
      "Cross-chain swaps for stable assets, with approval, firewall checks and wallet signing built into one flow. Contracts are screened before execution.",
    tech: ["Angular", "TypeScript", "NgRx"],
    image: "/projects/stablecoin-swap.png",
  },
  {
    slug: "feature-flags",
    title: "Feature Flag System",
    description:
      "An admin panel tool to roll out features by environment and switch them on or off without a redeploy.",
    tech: ["Angular", "TypeScript", "RxJS"],
    image: "/projects/feature-flags.png",
  },
  {
    slug: "rbac",
    title: "RBAC – Role-Based Access Control",
    description:
      "Admins assign users to roles. Each role sets an authority level and carries only the permissions it needs.",
    tech: ["RBAC", "Angular", "TypeScript"],
    image: "/projects/rbac.png",
    imageFit: "contain",
  },
  {
    slug: "reward-tokens",
    title: "Reward Tokens Redesign",
    description:
      "A modern rebuild of a legacy rewards screen, with user criteria and clearer errors. Adoption grew 80%. It won an internal award.",
    tech: ["Angular", "SCSS", "Jasmine"],
  },
  {
    slug: "live-sports-mini-games",
    title: "Live-Sports Mini-Games",
    description:
      "Mini-games inside a live-sports platform that keep users engaged between events and open a new revenue stream.",
    tech: ["Angular", "TypeScript", "RxJS"],
  },
  {
    slug: "multi-market-sports-platform",
    title: "Multi-Market Sports Platform",
    description:
      "One codebase, themed with SCSS for 40+ brands across the US, UK, Europe and other markets. It serves 22M+ active users.",
    tech: ["Angular", "Python", "Robot Framework"],
  },
];
