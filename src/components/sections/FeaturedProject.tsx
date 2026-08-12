import Image from "next/image";
import { Check, ExternalLink, Workflow } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

export function FeaturedProject() {
  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="pointer-events-none absolute right-[-12rem] top-40 size-[30rem] rounded-full bg-accent/[0.07] blur-[130px]" />
      <div className="mx-auto max-w-content px-5 sm:px-7 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Featured project"
            title="Spot — sports booking and Play Together in one mobile product."
            description={portfolio.spot.description}
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="project-panel self-start overflow-hidden !p-0">
            <div className="relative aspect-[1.55/1] min-h-[360px] w-full overflow-hidden">
              <Image
                src="/assets/spot/spot-hero.webp"
                alt="Spot sports booking app promotional hero"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 690px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{portfolio.spot.category}</p>
                <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">{portfolio.spot.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">Flutter application backed by Supabase services, notifications, and deep-link navigation.</p>
                  </div>
                  <ButtonLink
                    href={portfolio.spot.website}
                    target="_blank"
                    rel="noreferrer"
                    showArrow
                    className="shrink-0"
                  >
                    Visit Live Website
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="project-panel" delay={0.08}>
            <p className="section-eyebrow">Product scope</p>
            <ul className="mt-6 grid gap-4">
              {portfolio.spot.capabilities.map((capability) => (
                <li key={capability} className="flex gap-3 text-sm leading-6 text-muted">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                    <Check aria-hidden="true" size={13} strokeWidth={3} />
                  </span>
                  {capability}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              {portfolio.spot.technologies.map((technology) => (
                <span key={technology} className="tech-pill">{technology}</span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.spot.images.slice(5).map((image, index) => (
            <Reveal
              key={image.src}
              className="relative aspect-[9/19] overflow-hidden rounded-[2rem] border border-white/10 bg-panel"
              delay={index * 0.04}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Reveal className="project-panel">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-accent/10 text-accent">
                <ExternalLink aria-hidden="true" size={20} />
              </span>
              <h3 className="text-xl font-semibold text-ink">My contribution</h3>
            </div>
            <ul className="mt-6 grid gap-3">
              {portfolio.spot.contribution.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-muted">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="project-panel" delay={0.06}>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-accent/10 text-accent">
                <Workflow aria-hidden="true" size={20} />
              </span>
              <h3 className="text-xl font-semibold text-ink">Technical challenges</h3>
            </div>
            <ul className="mt-6 grid gap-3">
              {portfolio.spot.challenges.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-muted">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
