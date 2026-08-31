type MetricStatProps = {
  value: string;
  caption: string;
  size?: "l" | "m";
};

const SIZES = {
  l: "text-[clamp(2.5rem,4.6vw,3.7rem)]",
  m: "text-[clamp(2.2rem,3.9vw,3.1rem)]",
};

export function MetricStat({ value, caption, size = "m" }: MetricStatProps) {
  return (
    <div>
      <div className={`leading-none text-[var(--rose)] ${SIZES[size]}`} style={{ fontFamily: "var(--font-display)" }}>
        {value}
      </div>
      <div className="mt-2.5 max-w-[22ch] text-sm leading-[1.5] text-[var(--ink-muted)]">{caption}</div>
    </div>
  );
}
