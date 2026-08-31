import { PRACTICES } from "../../data";
import { Reveal } from "../atoms/Reveal";
import { SectionHeading } from "../atoms/SectionHeading";
import { PracticeCard } from "../molecules/PracticeCard";

export function Practices() {
  return (
    <section id="practices" className="scroll-mt-24 bg-[var(--paper-warm)] px-[clamp(20px,4vw,48px)] py-[clamp(88px,12vw,180px)]">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading title="Three practices" meta="One team of one, three ways in" className="mb-[clamp(40px,6vw,80px)]" />
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-[clamp(36px,5vw,72px)]">
          {PRACTICES.map((practice, i) => (
            <Reveal key={practice.title} delay={i * 100}>
              <PracticeCard {...practice} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
