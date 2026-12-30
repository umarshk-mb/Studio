import { Mail } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export function Contact() {
  return (
    <footer id="contact" className="border-t border-border/60">
      <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
        <Reveal>
          <h2 className="text-balance text-4xl font-extrabold tracking-tight md:text-6xl">
            {site.contact.heading}
            <span className="text-accent">.</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild>
              <a href={`mailto:${profile.email}`}>
                <Mail /> {profile.email}
              </a>
            </Button>
            {profile.socials.map((s) => (
              <Button key={s.label} asChild variant="outline">
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </Button>
            ))}
          </div>
        </Reveal>
        <p className="mt-16 text-sm text-muted">
          © {profile.name}
        </p>
      </div>
    </footer>
  );
}
