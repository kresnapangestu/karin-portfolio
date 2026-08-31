import Image from "next/image";
import { SITE } from "../../data";
import { Button } from "../atoms/Button";
import { TextLink } from "../atoms/TextLink";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[min(92svh,900px)] flex-col overflow-hidden"
      style={{ background: "linear-gradient(180deg,#FFFFFF 0%, #FDFBF8 55%, #F7F5F1 100%)" }}
    >
      <div
        className="pointer-events-none absolute inset-0 animate-[washIn_600ms_ease-out_both] opacity-[.72]"
        style={{
          backgroundImage: "url('/assets/hero-wash.png')",
          backgroundSize: "145% auto",
          backgroundPosition: "50% 128%",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div
        className="relative mx-auto flex w-full max-w-[1440px] flex-wrap items-baseline justify-between gap-x-[clamp(12px,3vw,40px)] gap-y-1.5 px-[clamp(20px,4vw,48px)] pt-[clamp(20px,3vw,34px)] text-[clamp(10.5px,1.05vw,13px)] tracking-[.02em] text-[var(--ink)]"
        style={{ fontFamily: "var(--font-label)", fontWeight: 700 }}
      >
        <span>Social Media Specialist</span>
        <span>KOL Specialist</span>
        <span>Digital Marketing</span>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-wrap items-end gap-[clamp(24px,4vw,64px)] px-[clamp(20px,4vw,48px)]">
        <div className="min-w-0 flex-[1_1_min(430px,100%)] py-[clamp(32px,6vw,88px)] pt-[clamp(40px,9vw,120px)]">
          <h1
            className="m-0 text-[clamp(3.4rem,11vw,9.4rem)] leading-[1.02] tracking-[.01em] text-[var(--ink)]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
          >
            <span className="block animate-[riseIn_500ms_ease-out_both]">Layla</span>
            <span className="block animate-[riseIn_500ms_40ms_ease-out_both]">Roseanne</span>
            <span className="block animate-[riseIn_500ms_80ms_ease-out_both]">Karin</span>
          </h1>
          <p className="m-0 mt-[clamp(24px,3vw,38px)] max-w-[46ch] animate-[riseIn_500ms_140ms_ease-out_both] text-[clamp(1rem,1.15vw,1.125rem)] leading-[1.65] text-[var(--ink-muted)]">
            {SITE.tagline}
          </p>
          <div className="mt-[clamp(26px,3vw,40px)] flex flex-wrap items-center gap-x-6 gap-y-4 animate-[riseIn_500ms_200ms_ease-out_both]">
            <Button href="#contact">Send the brief</Button>
            <TextLink href="#work">See selected work</TextLink>
          </div>
        </div>

        <div className="mb-[calc(-1*clamp(26px,5vw,72px))] min-w-0 flex-[1_1_min(280px,100%)] animate-[settleIn_900ms_ease-out_both] self-end">
          <Image
            src="/assets/karin-portrait.png"
            alt="Layla Roseanne Karin, social media and KOL specialist"
            width={1080}
            height={1620}
            className="block h-auto w-[clamp(200px,44vw,470px)] saturate-[.96]"
            sizes="(max-width: 768px) 44vw, 470px"
            priority
          />
        </div>
      </div>
    </section>
  );
}
