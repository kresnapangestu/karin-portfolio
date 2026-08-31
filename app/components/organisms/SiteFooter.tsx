import { CONTACT_ROWS, SITE } from "../../data";
import { Button } from "../atoms/Button";
import { Reveal } from "../atoms/Reveal";
import { ContactRow } from "../molecules/ContactRow";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="scroll-mt-24 bg-[var(--cocoa)] px-[clamp(20px,4vw,48px)] pb-[clamp(28px,3vw,44px)] pt-[clamp(88px,12vw,168px)] text-[var(--ink-invert)]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] items-start gap-[clamp(36px,5vw,72px)]">
          <Reveal>
            <div>
              <h2
                className="m-0 text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.02] tracking-[.01em] text-[var(--ink-invert)]"
                style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
              >
                Work
                <br />
                together
              </h2>
              <p className="m-0 mt-[clamp(20px,2.5vw,32px)] max-w-[40ch] text-base leading-[1.65] text-[rgba(250,248,245,.78)]">
                Tell me the brand, the quarter and the budget shape. I&apos;ll tell you honestly whether social, creators or paid is the thing to fix first.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-col gap-0">
              {CONTACT_ROWS.map((row) => (
                <ContactRow key={row.label} {...row} />
              ))}
              <p className="m-0 mt-[22px] text-[13px] leading-[1.6] text-[rgba(250,248,245,.6)]">
                Based in {SITE.city}. Working with brands across {SITE.country}. Replies within two working days.
              </p>
              <Button href={`mailto:${SITE.email}`} variant="inverse" className="mt-[clamp(24px,3vw,36px)] self-start">
                Send the brief
              </Button>
            </div>
          </Reveal>
        </div>
        <div
          className="mt-[clamp(56px,8vw,120px)] flex flex-wrap items-baseline justify-between gap-5 border-t border-[rgba(250,248,245,.18)] pt-[22px]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="text-[clamp(1.4rem,2.8vw,2.2rem)] tracking-[.01em] text-[var(--ink-invert)]">{SITE.name}</span>
          <span className="text-[clamp(1.4rem,2.8vw,2.2rem)] tracking-[.04em] text-[rgba(250,248,245,.72)]">Portfolio</span>
        </div>
      </div>
    </footer>
  );
}
