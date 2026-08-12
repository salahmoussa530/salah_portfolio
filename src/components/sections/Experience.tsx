import { BriefcaseBusiness } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-content px-5 sm:px-7 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Professional experience"
            title="Shipping Flutter applications within a collaborative engineering workflow."
          />
        </Reveal>

        <Reveal className="mt-14" delay={0.08}>
          <article className="project-panel relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-1 bg-accent" />
            <div className="grid gap-10 p-1 lg:grid-cols-[0.42fr_1fr]">
              <div>
                <span className="grid size-12 place-items-center rounded-full bg-accent/10 text-accent">
                  <BriefcaseBusiness aria-hidden="true" size={22} />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{portfolio.experience.period}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink">{portfolio.experience.role}</h3>
                <p className="mt-2 text-lg text-muted">{portfolio.experience.company}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {portfolio.experience.responsibilities.map((responsibility) => (
                  <li key={responsibility} className="flex gap-3 rounded-2xl border border-line bg-card p-5 text-sm leading-6 text-muted">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
