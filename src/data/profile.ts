export const profile = {
  name: "Mohammed Umer",
  role: "Software Engineer",
  location: "Bengaluru, India",
  headline: "I build fast, reliable interfaces for products people trust.",
  intro:
    "Angular and TypeScript engineer. I have shipped UI for a sports platform with 22M+ daily active users and for an institutional digital asset custody platform.",
  about: [
    "I am a software engineer who loves writing quality code and is always curious to learn more. I started in 2022 and work mostly with Angular, React, TypeScript and NgRx. I care about clean state, reusable components and pages that stay fast.",
    "I began on a large sports product used in the US, UK and Europe. Today I build secure transaction flows for digital asset custody. Both jobs taught me the same thing: small details matter when many people depend on your code.",
    "I like profiling slow screens, writing clear docs, and reviewing code with teammates.",
  ],
  skills: {
    Frontend: [
      "Data Structures",
      "Angular",
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "NgRx",
      "RxJS",
      "HTML",
      "CSS / SCSS",
      "ShadCn",
      "Tailwind CSS",
      "Storybook",
    ],
    Backend: [
      "Node.js",
      "Express",
      "Python",
      "REST APIs",
    ],
    "Testing & Tooling": [
      "Jest",
      "Jasmine",
      "Git",
      "GitLab",
      "CI/CD",
      "NX Monorepo",
      "Chrome DevTools",
      "Redux DevTools",
    ],
    "Also Used": ["Agile / Scrum", "Sitecore", "Kibana", "Jira"],
  } as Record<string, string[]>,
  education: {
    school: "Anjuman Institute of Technology and Management",
    degree: "B.E. in Computer Science (VTU)",
    period: "2018 – 2022",
  },
  achievements: [
    "Champion Managerial Award at Ivy Comptech for the Reward Tokens redesign.",
    "Finalist among 100+ participants in an internal quiz competition.",
  ],
  email: "imumarcse@gmail.com",
  // PDF lives in /public. Replace public/resume.pdf to update it. Set resumeUrl to "" to hide the buttons.
  // The buttons open the PDF in a new tab. Visitors download it from the browser's viewer.
  resumeUrl: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/umarshk-mb" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/umar-mb" },
  ],
};
