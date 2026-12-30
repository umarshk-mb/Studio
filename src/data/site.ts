export type SectionId = "about" | "projects" | "experience" | "contact";

type SectionConfig = {
  id: SectionId;
  /** Text in the nav. */
  label: string;
  /** Heading on the page. */
  title: string;
  enabled: boolean;
};

export const site = {
  // Set NEXT_PUBLIC_SITE_URL in .env.local (dev) or Vercel (prod). See .env.example.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  themeColor: "#09090b",

  // Order here = order on the page and in the nav. Set enabled:false to hide a section.
  sections: [
    { id: "about", label: "About", title: "About", enabled: true },
    { id: "projects", label: "Projects", title: "Projects", enabled: true },
    { id: "experience", label: "Experience", title: "Experience", enabled: true },
    { id: "contact", label: "Contact", title: "Contact", enabled: true },
  ] as SectionConfig[],

  hero: {
    // Point href at any section id, or any URL.
    primaryCta: { label: "View projects", href: "#projects" },
    resumeLabel: "Download CV",
  },

  experience: { resumeLabel: "Download resume" },

  contact: { heading: "Let's build something" },
};

export const enabledSections = site.sections.filter((s) => s.enabled);

export function getSection(id: SectionId) {
  return site.sections.find((s) => s.id === id)!;
}
