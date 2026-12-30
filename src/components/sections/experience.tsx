import { FileText } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { Timeline } from "@/components/scroll-fx";
import { Button } from "@/components/ui/button";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { getSection, site } from "@/data/site";

export function Experience() {
  return (
    <Section id="experience" title={getSection("experience").title}>
      <Timeline>
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative pl-8">
            <span
              aria-hidden
              className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent"
            />
            <Reveal>
              <p className="font-mono text-sm text-muted">{job.period}</p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight">
                {job.role} <span className="text-accent">@</span> {job.company}
              </h3>
              <p className="mt-1 text-sm text-muted">
                <span className="font-mono text-accent">Domain:</span>{" "}
                {job.domain}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-muted marker:text-accent">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </Timeline>
      {profile.resumeUrl && (
        <Reveal className="mt-12">
          <Button asChild variant="outline">
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
              <FileText /> {site.experience.resumeLabel}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </Button>
        </Reveal>
      )}
    </Section>
  );
}
