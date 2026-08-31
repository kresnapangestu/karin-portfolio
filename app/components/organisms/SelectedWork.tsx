import { WORK } from "../../data";
import { Reveal } from "../atoms/Reveal";
import { SectionHeading } from "../atoms/SectionHeading";
import { WorkCard } from "../molecules/WorkCard";

export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-24 px-[clamp(20px,4vw,48px)] py-[clamp(88px,12vw,180px)]">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionHeading
            title="Selected work"
            meta="Three selected campaigns, 2024 to 2026"
            className="mb-[clamp(36px,5vw,64px)]"
          />
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-[clamp(24px,3vw,44px)] gap-y-[clamp(28px,3.5vw,56px)]">
          {WORK.map((work, i) => (
            <Reveal key={work.brand} delay={i * 100}>
              <WorkCard {...work} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
