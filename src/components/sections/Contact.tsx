import { Download, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { portfolio } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <div className="pointer-events-none absolute bottom-[-12rem] left-1/2 size-[38rem] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[140px]" />
      <div className="mx-auto max-w-content px-5 sm:px-7 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-line bg-surface px-6 py-10 shadow-2xl sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="absolute inset-0 grid-lines opacity-25" />
            <div className="relative grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <p className="section-eyebrow">Contact</p>
                <h2 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">Let&apos;s discuss a Flutter or mobile development opportunity.</h2>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted">For roles, product work, or technical conversations, email is the most direct way to reach me.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <ButtonLink href={`mailto:${portfolio.person.email}`} showArrow>
                    Send an Email
                  </ButtonLink>
                  <ButtonLink href={portfolio.assets.resume} download variant="secondary">
                    <Download aria-hidden="true" size={17} /> Download Résumé
                  </ButtonLink>
                  <ButtonLink href={portfolio.spot.website} target="_blank" rel="noreferrer" variant="text">
                    Visit Spot Website
                  </ButtonLink>
                </div>
              </div>

              <div className="grid gap-3">
                <a href={`mailto:${portfolio.person.email}`} className="contact-row">
                  <Mail aria-hidden="true" size={20} />
                  <span>
                    <small>Email</small>
                    {portfolio.person.email}
                  </span>
                </a>
                <a href={`tel:${portfolio.person.phone.replace(/\s/g, "")}`} className="contact-row">
                  <Phone aria-hidden="true" size={20} />
                  <span>
                    <small>Phone</small>
                    {portfolio.person.phone}
                  </span>
                </a>
                <div className="contact-row">
                  <MapPin aria-hidden="true" size={20} />
                  <span>
                    <small>Location</small>
                    {portfolio.person.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
