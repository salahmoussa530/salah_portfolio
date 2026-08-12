import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  showArrow?: boolean;
};

const variants = {
  primary:
    "border-primary bg-primary text-surface hover:border-primary-hover hover:bg-primary-hover focus-visible:outline-primary",
  secondary:
    "border-line bg-surface text-ink hover:border-primary hover:bg-card focus-visible:outline-primary",
  text: "border-transparent bg-transparent px-0 text-ink hover:text-primary focus-visible:outline-primary",
};

export function ButtonLink({
  children,
  className = "",
  variant = "primary",
  showArrow = false,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="inline-flex items-center justify-center gap-2">{children}</span>
      {showArrow ? <ArrowUpRight aria-hidden="true" size={17} /> : null}
    </a>
  );
}
