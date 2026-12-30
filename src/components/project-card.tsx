import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, tech, image, imageFit, liveUrl, repoUrl } =
    project;

  return (
    <Card className="group h-full transition-transform duration-300 hover:-translate-y-1 hover:border-accent/60">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-accent/25 via-card to-background">
        {image && (
          <Image
            src={image}
            alt={`${title} screenshot`}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, 100vw"
            className={imageFit === "contain" ? "object-contain" : "object-cover"}
          />
        )}
      </div>
      <CardContent>
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {tech.map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
        </ul>
        {(liveUrl || repoUrl) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            {liveUrl && (
              <Button asChild size="sm">
                <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                  Live <ArrowUpRight />
                  <span className="sr-only">: {title} (opens in new tab)</span>
                </a>
              </Button>
            )}
            {repoUrl && (
              <Button asChild size="sm" variant="outline">
                <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                  Code
                  <span className="sr-only">: {title} (opens in new tab)</span>
                </a>
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
