import { FACT_ROWS, TAGS } from "../../data";
import { Reveal } from "../atoms/Reveal";
import { Tag } from "../atoms/Tag";
import { FactRow } from "../molecules/FactRow";

export function Positioning() {
  return (
    <section className="px-[clamp(20px,4vw,48px)] py-[clamp(88px,12vw,180px)]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] items-start gap-[clamp(32px,5vw,88px)]">
        <Reveal className="col-span-1">
          <p className="m-0 max-w-[52ch] text-[clamp(1.05rem,1.4vw,1.35rem)] leading-[1.62] text-[var(--ink)]">
            I&apos;ve spent the last few years inside Indonesian beauty and lifestyle brands, mostly in the messy middle, the part where a content calendar has to survive real production, and a creator list has to survive real budgets. I run social as a system: voice, format, cadence. Then I cast the creators who can carry it and buy the media that makes it land.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="flex flex-col gap-0">
            {FACT_ROWS.map((fact) => (
              <FactRow key={fact.label} {...fact} />
            ))}
            <div className="flex flex-wrap gap-2 pt-5">
              {TAGS.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
