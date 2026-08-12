import { MapPin, Smartphone, BriefcaseBusiness, Languages } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { portfolio } from "@/data/portfolio";

const icons = [MapPin, Smartphone, BriefcaseBusiness, Languages];

export function About() {
  return (
    <section id="about" className="bg-accent text-black">
      <div className="mx-auto grid max-w-content gap-12 px-5 py-24 sm:px-7 lg:grid-cols-[0.72fr_1.28fr] lg:px-8 lg:py-32">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/60">About me</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
            Product-aware mobile engineering, grounded in maintainable code.
          </h2>
        </Reveal>

        <div className="space-y-8">
          <Reveal className="space-y-5">
            {portfolio.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-pretty text-lg leading-8 text-black/75 sm:text-xl">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {portfolio.about.facts.map(([label, value], index) => {
              const Icon = icons[index];
              return (
                <Reveal key={label} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-black/[0.15] bg-black/[0.05] p-5">
                    <Icon aria-hidden="true" size={20} />
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-black/[0.55]">{label}</p>
                    <p className="mt-2 font-semibold text-black">{value}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
      <div className="section-curve section-curve--dark" aria-hidden="true" />
    </section>
  );
}
