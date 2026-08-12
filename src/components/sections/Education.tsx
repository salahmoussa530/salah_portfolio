import { GraduationCap, Languages } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { portfolio } from "@/data/portfolio";

export function Education() {
  return (
    <section className="text-black">
      <div className="section-curve section-curve--green" aria-hidden="true" />
      <div className="bg-accent">
        <div className="mx-auto max-w-content px-5 py-24 sm:px-7 lg:px-8 lg:py-28">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/60">Education & languages</p>
            <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Engineering foundations and clear communication.</h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <Reveal className="rounded-[2rem] border border-black/[0.15] bg-black/[0.04] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <GraduationCap aria-hidden="true" />
              <h3 className="text-xl font-semibold">Education</h3>
            </div>
            <div className="mt-7 divide-y divide-black/15">
              {portfolio.education.map((item) => (
                <article key={item.qualification} className="grid gap-2 py-6 first:pt-0 sm:grid-cols-[1fr_auto]">
                  <div>
                    <p className="font-semibold">{item.qualification} — {item.field}</p>
                    <p className="mt-2 text-sm text-black/[0.65]">{item.institution}</p>
                  </div>
                  <p className="text-sm font-semibold text-black/60">{item.period}</p>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal className="rounded-[2rem] border border-black/[0.15] bg-black/[0.04] p-7 sm:p-9" delay={0.06}>
            <div className="flex items-center gap-3">
              <Languages aria-hidden="true" />
              <h3 className="text-xl font-semibold">Languages</h3>
            </div>
            <div className="mt-7 grid gap-3">
              {portfolio.languages.map(([language, level]) => (
                <div key={language} className="flex items-center justify-between rounded-2xl border border-black/[0.15] px-5 py-4">
                  <span className="font-semibold">{language}</span>
                  <span className="text-sm text-black/60">{level}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        </div>
        <div className="section-curve section-curve--dark" aria-hidden="true" />
      </div>
    </section>
  );
}
