// Placeholder content. Replace every value before you deploy.
export const profile = {
  name: "Your Name",
  role: "Software Engineer",
  headline: "I build fast, reliable software that people enjoy using.",
  intro:
    "Short pitch: what you build, the stack you love, and the kind of problems you want to solve.",
  about: [
    "Write two or three short paragraphs about yourself. Say what you do, how you work, and what you care about.",
    "Mention one or two things outside work. It makes the page feel human.",
  ],
  skills: {
    Languages: ["TypeScript", "JavaScript", "Python"],
    Frontend: ["React", "Next.js", "Tailwind CSS"],
    "Backend & Tools": ["Node.js", "PostgreSQL", "Docker", "Git"],
  } as Record<string, string[]>,
  email: "you@example.com",
  // Put your PDF in /public and set this to "/resume.pdf". Leave empty to hide the button.
  resumeUrl: "",
  socials: [
    { label: "GitHub", href: "https://github.com/your-handle" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-handle" },
  ],
};
