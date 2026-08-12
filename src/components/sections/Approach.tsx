import { ArrowDownRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

export function Approach() {
  return (
    <section className="py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-content px-5 sm:px-7 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Development approach"
            title="The engineering principles behind my day-to-day decisions."
          />
        </Reveal>

        <div className="mt-14 divide-y divide-line border-y border-line">
          {portfolio.approach.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 0.04}>
              <article className="group grid gap-5 py-8 sm:grid-cols-[5rem_0.7fr_1fr_auto] sm:items-start lg:py-10">
                <span className="text-sm font-semibold text-primary">0{index + 1}</span>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink">{principle.title}</h3>
                <p className="max-w-2xl text-sm leading-7 text-muted">{principle.description}</p>
                <ArrowDownRight aria-hidden="true" className="hidden text-line transition group-hover:text-accent sm:block" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
