import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/profile";
import { getSection } from "@/data/site";

export function About() {
  return (
    <Section id="about" title={getSection("about").title}>
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal className="space-y-4 text-lg leading-relaxed text-muted">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="space-y-6">
          {Object.entries(profile.skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="mb-3 font-mono text-sm text-accent">{group}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <li key={s}>
                    <Badge>{s}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
