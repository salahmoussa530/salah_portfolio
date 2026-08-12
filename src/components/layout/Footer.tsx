import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-content flex-col gap-3 px-5 text-sm text-muted sm:px-7 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} Salah Moussa.</p>
        <p>{portfolio.person.title}</p>
      </div>
    </footer>
  );
}
