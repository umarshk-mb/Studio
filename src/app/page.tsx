import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-fx";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { enabledSections, type SectionId } from "@/data/site";

// To add a section: build the component, add its id to SectionId, register it here and in site.ts.
const registry: Record<SectionId, () => React.ReactNode> = {
  about: () => <About />,
  projects: () => <Projects />,
  experience: () => <Experience />,
  contact: () => <Contact />,
};

export default function Home() {
  const mainSections = enabledSections.filter((s) => s.id !== "contact");
  const showContact = enabledSections.some((s) => s.id === "contact");

  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        {mainSections.map((s) => (
          <div key={s.id}>{registry[s.id]()}</div>
        ))}
      </main>
      {showContact && registry.contact()}
    </>
  );
}
