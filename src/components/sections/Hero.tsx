import Image from "next/image";
import { Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { portfolio } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-24 sm:pt-28 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-20 grid-lines opacity-[0.35]" />
      <div className="pointer-events-none absolute -left-48 top-20 -z-10 size-[34rem] rounded-full bg-accent/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute right-[-15rem] top-[-8rem] -z-10 size-[36rem] rounded-full border border-accent/20" />

      <div className="mx-auto grid max-w-content items-center gap-10 px-5 pb-16 sm:px-7 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-20">
        <Reveal className="relative z-10">

          <p className="text-xs font-semibold tracking-[0.2em] text-muted sm:text-sm">
            {portfolio.person.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.05em] text-ink sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
            I build maintainable mobile applications connected to real backend systems.
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg">
            I&apos;m {portfolio.person.displayName}, a Flutter developer based in {portfolio.person.location}. I work with Flutter, Dart, Riverpod, Supabase, and REST APIs to build clear, scalable cross-platform experiences.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#projects" showArrow>
              View My Work
            </ButtonLink>
            <ButtonLink href={portfolio.assets.resume} download variant="secondary">
              Download Résumé
            </ButtonLink>
            <ButtonLink
              href={`mailto:${portfolio.person.email}`}
              variant="text"
              className="justify-start sm:ml-2"
            >
              <Mail aria-hidden="true" size={17} /> Contact Me
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-[720px]" delay={0.1}>
          <div className="relative aspect-[1.03/1] min-h-[360px] sm:min-h-[500px]">
            <div className="absolute inset-x-[4%] top-[8%] h-[76%] rounded-[2.25rem] border border-white/10 bg-white/[0.03] shadow-2xl" />
            <div className="absolute left-[1%] top-[15%] w-[42%] -rotate-[8deg] overflow-hidden rounded-[1.7rem] border border-white/[0.15] bg-panel shadow-2xl sm:left-[6%] sm:w-[37%]">
              <Image
                src="/assets/spot/book-venues.webp"
                alt="Spot sports venue discovery promotional screen"
                width={946}
                height={2048}
                className="h-auto w-full"
                priority
                sizes="(max-width: 1024px) 38vw, 260px"
              />
            </div>
            <div className="absolute right-[0%] top-[4%] z-10 w-[47%] rotate-[5deg] overflow-hidden rounded-[1.9rem] border border-accent/30 bg-panel shadow-soft sm:right-[5%] sm:w-[42%]">
              <Image
                src="/assets/spot/play-together.webp"
                alt="Spot Play Together promotional screen"
                width={946}
                height={2048}
                className="h-auto w-full"
                priority
                sizes="(max-width: 1024px) 44vw, 300px"
              />
            </div>
            <div className="absolute bottom-[3%] left-[19%] right-[8%] z-20 overflow-hidden rounded-[1.5rem] border border-white/[0.15] bg-black shadow-2xl sm:left-[24%]">
              <Image
                src="/assets/spot/spot-hero.webp"
                alt="Spot sport booking app promotional banner"
                width={1794}
                height={876}
                className="h-auto w-full"
                priority
                sizes="(max-width: 1024px) 70vw, 500px"
              />
            </div>
            <div className="absolute bottom-[8%] left-[2%] z-30 rounded-2xl border border-white/[0.15] bg-black/80 px-4 py-3 backdrop-blur sm:left-[8%]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-accent">Featured product</p>
              <p className="mt-1 text-sm font-semibold text-white">Spot · Flutter + Supabase</p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="section-curve section-curve--green" aria-hidden="true" />
    </section>
  );
}
