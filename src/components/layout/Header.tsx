"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/[0.9] backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-content items-center justify-between px-5 sm:px-7 lg:px-8">
        <a
          href="#home"
          className="group inline-flex items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="Salah Moussa — back to top"
        >
          <span className="grid size-9 place-items-center rounded-full border border-primary/20 bg-primary/10 text-sm font-bold text-primary">
            SM
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-ink sm:block">
            Salah Moussa
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {portfolio.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition hover:text-ink focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink
            href={portfolio.assets.resume}
            download
            variant="secondary"
            className="min-h-10 px-4 py-2"
          >
            Résumé
          </ButtonLink>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-line bg-surface transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto grid max-w-content gap-1 px-5 py-5" aria-label="Mobile navigation">
          {portfolio.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-medium text-muted transition hover:bg-background hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              {item.label}
            </a>
          ))}
          <ButtonLink
            href={portfolio.assets.resume}
            download
            className="mt-3 w-full"
          >
            Download Résumé
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
