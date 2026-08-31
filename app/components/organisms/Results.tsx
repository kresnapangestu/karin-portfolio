import { RESULTS } from "../../data";
import { Reveal } from "../atoms/Reveal";
import { MetricStat } from "../molecules/MetricStat";

export function Results() {
  return (
    <section id="results" className="scroll-mt-24 relative overflow-hidden bg-[var(--paper)] px-[clamp(20px,4vw,48px)] py-[clamp(88px,12vw,180px)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: "url('/assets/hero-wash.png')",
          backgroundSize: "120% auto",
          backgroundPosition: "50% 60%",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className="relative mx-auto max-w-[1200px]">
        <Reveal>
          <h2
            className="m-0 mb-[clamp(40px,5vw,72px)] text-[clamp(2.1rem,5vw,4.1rem)] leading-none tracking-[.01em]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
          >
            Results
          </h2>
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] gap-[clamp(32px,4vw,56px)]">
          {RESULTS.map((result, i) => (
            <Reveal key={result.caption} delay={i * 80}>
              <MetricStat {...result} size="l" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
