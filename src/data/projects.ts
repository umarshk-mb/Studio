export type Project = {
  /** Unique id. Lowercase, no spaces. Used as the list key. */
  slug: string;
  title: string;
  description: string;
  tech: string[];
  /** Optional. Path under /public, e.g. "/projects/app.png". A gradient shows when empty. */
  image?: string;
  /** Optional. The "Live" button is hidden when this is empty. */
  liveUrl?: string;
  /** Optional. The "Code" link is hidden when this is empty. */
  repoUrl?: string;
};

// Placeholder content. Replace before you deploy.
export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    description:
      "One or two sentences: the problem, your solution, and the result.",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-handle/project-one",
  },
  {
    slug: "project-two",
    title: "Project Two",
    description:
      "A project with no live link. The card hides the button on its own.",
    tech: ["React", "Node.js"],
    repoUrl: "https://github.com/your-handle/project-two",
  },
  {
    slug: "project-three",
    title: "Project Three",
    description: "Keep descriptions short. Lead with the outcome.",
    tech: ["Python", "Docker"],
    liveUrl: "https://example.com",
  },
];
