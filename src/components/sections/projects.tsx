import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { projects } from "@/data/projects";
import { getSection } from "@/data/site";

export function Projects() {
  return (
    <Section id="projects" title={getSection("projects").title}>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
