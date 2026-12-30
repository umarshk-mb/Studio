import { Reveal } from "@/components/reveal";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl px-5 py-20 md:py-28">
      <Reveal>
        <h2 className="mb-10 text-3xl font-bold tracking-tight md:text-4xl">
          <span className="text-accent">/</span> {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}
