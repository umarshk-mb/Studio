import { ArrowDown, FileText } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { HeroFade } from "@/components/scroll-fx";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-border/60"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
      />
      <HeroFade className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-5 py-20">
        <Reveal>
          <p className="mb-5 font-mono text-sm text-accent">
            {profile.role} · {profile.location}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="text-balance text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            {profile.name}
            <span className="text-accent">.</span>
            <span className="mt-3 block text-muted">{profile.headline}</span>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
          <Button asChild>
            <a href={site.hero.primaryCta.href}>
              {site.hero.primaryCta.label} <ArrowDown />
            </a>
          </Button>
          {profile.resumeUrl && (
            <Button asChild variant="outline">
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                <FileText /> {site.hero.resumeLabel}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </Button>
          )}
        </Reveal>
      </HeroFade>
    </section>
  );
}
