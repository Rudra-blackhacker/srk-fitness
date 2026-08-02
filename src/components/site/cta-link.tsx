import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "onDark";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "bg-electric text-primary-foreground glow-cta hover:-translate-y-0.5 hover:brightness-110",
  ghost:
    "border border-border bg-card/70 text-foreground backdrop-blur-md hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary",
  onDark:
    "border border-navy-foreground/25 bg-navy-foreground/10 text-navy-foreground backdrop-blur-md hover:-translate-y-0.5 hover:bg-navy-foreground/20",
};

export function CtaLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">) {
  return (
    <a href={href} className={cn(base, variants[variant], className)} {...rest}>
      {children}
      {arrow ? (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </a>
  );
}
