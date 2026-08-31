import { CASE_METRICS, CASE_ROWS } from "../../data";
import { Reveal } from "../atoms/Reveal";
import { SectionHeading } from "../atoms/SectionHeading";
import { MetricStat } from "../molecules/MetricStat";

export function CaseStudy() {
  return (
    <section
      id="case"
      className="scroll-mt-24 bg-[var(--paper-warm)] py-[clamp(88px,12vw,180px)]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,4vw,48px)]">
        <Reveal>
          <SectionHeading
            title={
              <>
                One campaign
                <br />
                in depth
              </>
            }
            meta={'eBright Skin, "Second Skin" launch 2025'}
            className="mb-[clamp(32px,4vw,56px)]"
          />
        </Reveal>
      </div>
      <Reveal>
        <div className="h-[clamp(240px,42vw,540px)] w-full bg-[#EFEAE3]">
          <div className="flex h-full w-full items-center justify-center bg-[#F0EBE4] text-[13px] tracking-[.02em] text-[#9A938C]">
            Campaign key visual, 3:2 full bleed
          </div>
        </div>
      </Reveal>
      <div className="mx-auto max-w-[820px] px-[clamp(20px,4vw,48px)] pt-[clamp(40px,6vw,88px)]">
        {CASE_ROWS.map((row, i) => (
          <Reveal key={row.label} delay={i * 80}>
            <div
              className={`flex flex-wrap gap-x-[clamp(24px,4vw,56px)] gap-y-2.5 py-[26px] ${
                i < CASE_ROWS.length - 1 ? "border-b border-[var(--line)]" : ""
              }`}
            >
              <span
                className="min-w-[120px] flex-none text-[17px]"
                style={{ fontFamily: "var(--font-label)", fontWeight: 700 }}
              >
                {row.label}
              </span>
              <p className="m-0 flex-[1_1_min(360px,100%)] text-base leading-[1.65] text-[var(--ink)]">
                {row.body}
              </p>
            </div>
          </Reveal>
        ))}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-8 pt-[clamp(32px,4vw,56px)]">
          {CASE_METRICS.map((metric, i) => (
            <Reveal key={metric.caption} delay={i * 80}>
              <MetricStat {...metric} size="m" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
