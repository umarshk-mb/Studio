export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

// Placeholder content. Replace before you deploy.
export const experience: Experience[] = [
  {
    role: "Senior Software Engineer",
    company: "Company Name",
    period: "2023 – Present",
    points: [
      "Led X, which improved Y by Z%.",
      "Built and shipped A for B users.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Previous Company",
    period: "2020 – 2023",
    points: [
      "Owned the C service end to end.",
      "Cut D from 10s to 2s.",
    ],
  },
];
