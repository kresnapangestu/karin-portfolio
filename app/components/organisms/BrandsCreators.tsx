import { BRANDS } from "../../data";
import { Reveal } from "../atoms/Reveal";
import { SectionHeading } from "../atoms/SectionHeading";

export function BrandsCreators() {
  return (
    <section className="px-[clamp(20px,4vw,48px)] py-[clamp(88px,12vw,180px)]">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading title="Brands & creators" meta="Selected, 2023 to 2026" size="m" className="mb-[clamp(32px,4vw,56px)]" />
        </Reveal>
        <Reveal delay={100}>
          <p className="m-0 text-[clamp(1.15rem,2vw,1.7rem)] leading-[1.6] text-[var(--ink)]" style={{ fontFamily: "var(--font-label)", fontWeight: 700 }}>
            {BRANDS.join(" · ")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
