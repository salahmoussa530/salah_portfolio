import { CloudCog, Code2, Database, GitBranch, Navigation, Smartphone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

const icons = [Smartphone, Navigation, CloudCog, Code2, Database, GitBranch];

export function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-surface py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-7 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical skills"
            title="A practical stack for mobile products, integrations, and team delivery."
            description="Skills are grouped by how they are used in application development rather than presented as self-rated percentages."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={group.title} delay={(index % 3) * 0.05}>
                <article className="h-full rounded-[1.6rem] border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent">
                  <span className="grid size-11 place-items-center rounded-full border border-accent/25 bg-accent/[0.08] text-accent">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-ink">{group.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{group.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span key={skill} className="tech-pill">{skill}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
