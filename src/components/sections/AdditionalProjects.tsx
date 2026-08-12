import { Barcode, Boxes, Database, PackageCheck, ShoppingBag, WifiOff } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

const projectVisuals = [
  {
    Icon: Barcode,
    supporting: [WifiOff, Database, Boxes],
    label: "Offline-first retail flow",
  },
  {
    Icon: ShoppingBag,
    supporting: [PackageCheck, Database, Boxes],
    label: "Commerce operations flow",
  },
];

export function AdditionalProjects() {
  return (
    <section className="border-y border-white/[0.08] bg-white/[0.018] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-7 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Additional projects"
            title="Systems built around real operational constraints."
            description="These projects demonstrate offline data handling, hardware integration, inventory workflows, and full-stack commerce features without relying on invented product screenshots."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {portfolio.projects.map((project, index) => {
            const visual = projectVisuals[index];
            const MainIcon = visual.Icon;
            return (
              <Reveal key={project.title} delay={index * 0.07}>
                <article className="project-panel h-full overflow-hidden p-0">
                  <div className="relative min-h-[270px] overflow-hidden border-b border-white/10 bg-black p-7 sm:p-9">
                    <div className="absolute inset-0 grid-lines opacity-[0.35]" />
                    <div className="absolute -right-16 -top-16 size-56 rounded-full bg-accent/[0.08] blur-[70px]" />
                    <div className="relative flex h-full flex-col justify-between gap-12">
                      <div className="flex items-start justify-between">
                        <span className="grid size-16 place-items-center rounded-2xl border border-accent/25 bg-accent/[0.08] text-accent">
                          <MainIcon aria-hidden="true" size={30} />
                        </span>
                        <p className="max-w-36 text-right text-xs font-semibold uppercase tracking-[0.17em] text-white/[0.45]">{visual.label}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        {visual.supporting.map((Icon, iconIndex) => (
                          <span key={iconIndex} className="grid size-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/70">
                            <Icon aria-hidden="true" size={20} />
                          </span>
                        ))}
                        <div className="ml-1 h-px flex-1 bg-gradient-to-r from-accent/70 to-transparent" />
                      </div>
                    </div>
                  </div>

                  <div className="p-7 sm:p-9">
                    <p className="section-eyebrow">{project.category}</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-ink">{project.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-muted">{project.description}</p>
                    <ul className="mt-7 grid gap-3">
                      {project.capabilities.map((capability) => (
                        <li key={capability} className="flex gap-3 text-sm leading-6 text-muted">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          {capability}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span key={technology} className="tech-pill">{technology}</span>
                      ))}
                    </div>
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
