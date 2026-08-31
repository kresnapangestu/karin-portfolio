import Image from "next/image";
import { NAV_LINKS } from "../../data";
import { focusRing } from "../atoms/focusRing";

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-20 [box-shadow:0_1px_0_rgba(46,43,40,.06)]"
      style={{ background: "rgba(247,245,241,0.86)", backdropFilter: "saturate(1.1) blur(6px)" }}
    >
      <div className="mx-auto flex min-h-[60px] max-w-[1440px] flex-wrap items-baseline justify-between gap-x-5 gap-y-2 px-[clamp(16px,4vw,48px)] py-3">
        <a href="#top" className={`flex shrink-0 items-center gap-[11px] whitespace-nowrap transition-transform duration-200 hover:scale-105 motion-reduce:hover:scale-100 ${focusRing}`}>
          <Image src="/assets/logo-k.png" alt="Layla Roseanne Karin" width={58} height={39} className="block h-auto w-10 shrink-0" priority />
        </a>
        <nav className="flex flex-wrap items-baseline justify-end gap-x-[clamp(12px,2.4vw,34px)] gap-y-2 text-[clamp(12px,1.05vw,13px)] text-[var(--ink-muted)]">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={`text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--rose)] ${focusRing}`}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className={`border-b border-[var(--rose)] pb-[2px] text-[var(--ink)] ${focusRing}`}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
