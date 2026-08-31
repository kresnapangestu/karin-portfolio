type WorkCardProps = {
  brand: string;
  year: string;
  role: string;
  metric: string;
  placeholder: string;
};

export function WorkCard({ brand, year, role, metric, placeholder }: WorkCardProps) {
  return (
    <article className="group">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--paper-warm)]">
        <div className="flex h-full w-full items-center justify-center bg-[#F0EBE4] text-[13px] tracking-[.02em] text-[#9A938C] saturate-75 transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.02] group-hover:saturate-100 motion-reduce:group-hover:scale-100">
          {placeholder}
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="m-0 text-[clamp(1.05rem,1.3vw,1.25rem)]" style={{ fontFamily: "var(--font-label)", fontWeight: 700 }}>
          {brand}
        </h3>
        <span className="whitespace-nowrap text-[13px] text-[var(--ink-muted)]">{year}</span>
      </div>
      <p className="m-0 mt-1.5 text-sm text-[var(--ink-muted)]">{role}</p>
      <p className="m-0 mt-2.5 text-[clamp(1.35rem,1.9vw,1.7rem)] text-[var(--rose)]" style={{ fontFamily: "var(--font-display)" }}>
        {metric}
      </p>
    </article>
  );
}
