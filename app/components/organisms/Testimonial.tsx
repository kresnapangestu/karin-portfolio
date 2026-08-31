import { TESTIMONIAL } from "../../data";
import { Reveal } from "../atoms/Reveal";

export function Testimonial() {
  return (
    <section className="px-[clamp(20px,4vw,48px)] py-[clamp(88px,12vw,180px)]">
      <div className="mx-auto max-w-[900px]">
        <Reveal>
          <blockquote
            className="m-0 text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.32] text-[var(--ink)]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
          >
            {TESTIMONIAL.quote}
          </blockquote>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-[clamp(28px,3vw,44px)] flex flex-wrap items-baseline justify-between gap-6 border-t border-[var(--line)] pt-5">
            <span className="text-base" style={{ fontFamily: "var(--font-label)", fontWeight: 700 }}>
              {TESTIMONIAL.name}
            </span>
            <span className="text-sm text-[var(--ink-muted)]">{TESTIMONIAL.title}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
