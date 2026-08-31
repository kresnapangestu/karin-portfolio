type SectionHeadingProps = {
  title: React.ReactNode;
  meta?: string;
  size?: "l" | "m";
  className?: string;
};

const SIZES = {
  l: "text-[clamp(2.1rem,5vw,4.1rem)]",
  m: "text-[clamp(1.7rem,3vw,2.4rem)]",
};

export function SectionHeading({ title, meta, size = "l", className = "" }: SectionHeadingProps) {
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-6 ${className}`}>
      <h2
        className={`m-0 leading-none tracking-[.01em] ${SIZES[size]}`}
        style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
      >
        {title}
      </h2>
      {meta && <span className="text-sm text-[var(--ink-muted)]">{meta}</span>}
    </div>
  );
}
