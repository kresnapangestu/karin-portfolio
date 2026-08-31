import { focusRing } from "./focusRing";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "inverse";
  className?: string;
};

const VARIANTS = {
  primary: "bg-[var(--cocoa)] text-[var(--ink-invert)] hover:bg-[var(--cocoa-hover)]",
  inverse: "bg-[var(--ink-invert)] text-[var(--ink)] hover:bg-[var(--paper)]",
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center rounded-full px-7 py-[13px] text-[15px] font-medium transition-[transform,background-color] duration-150 hover:-translate-y-px active:translate-y-0 motion-reduce:hover:translate-y-0 ${VARIANTS[variant]} ${focusRing} ${className}`}
    >
      {children}
    </a>
  );
}
