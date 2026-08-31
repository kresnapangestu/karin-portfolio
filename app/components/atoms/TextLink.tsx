import { focusRing } from "./focusRing";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function TextLink({ href, children, className = "" }: TextLinkProps) {
  return (
    <a
      href={href}
      className={`link-underline inline-flex min-h-11 items-center text-[15px] text-[var(--ink)] ${focusRing} ${className}`}
    >
      {children}
    </a>
  );
}
