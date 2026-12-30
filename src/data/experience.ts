export type Experience = {
  role: string;
  company: string;
  /** Industry or product area. Shown under the role line. */
  domain: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer I",
    company: "Liminal Custody",
    domain: "Institutional digital asset custody",
    period: "Sep 2025 – Present",
    points: [
      "Built a cross-chain stablecoin swap flow using an aggregation SDK, so users can move stable assets across several blockchain networks.",
      "Extended the transaction approval lifecycle to cover initiation, firewall checks, wallet signing and final execution for swaps.",
      "Added a pre-execution smart contract screening step to make transactions safer.",
      "Designed a feature flag system for the admin panel. Teams can roll out features by environment and toggle them without a redeploy.",
      "Building single sign-on with Auth0 between two products, with secure token-based access.",
    ],
  },
  {
    role: "Software Engineer I",
    company: "Ivy Comptech",
    domain: "Sports platform",
    period: "Jan 2024 – Jun 2025",
    points: [
      "Redesigned the legacy Reward Tokens interface with user criteria and clearer error handling. Feature adoption rose by 80%.",
      "Added in-house mini-games to a live-sports platform to keep users engaged during event downtime and open new revenue.",
      "Built reusable components and custom directives. Profiled and removed rendering bottlenecks to cut time-to-interactive.",
      "Wrote lightweight web services for feature flags and configuration-driven UI.",
      "Fixed defects during releases to keep deployments stable.",
    ],
  },
  {
    role: "Trainee Software Engineer",
    company: "Ivy Comptech",
    domain: "Sports platform",
    period: "Nov 2022 – Dec 2023",
    points: [
      "Worked on a sports product suite for 22M+ active users. One codebase served 40+ brands through SCSS themes for the US, UK, Europe and other markets.",
      "Fixed bugs, resolved incidents and added user-interaction tracking to support data-driven decisions.",
      "Improved automated tests with Python and Robot Framework. Coverage went up and manual effort went down.",
    ],
  },
];
