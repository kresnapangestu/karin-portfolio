export function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-[var(--line)] py-[18px]">
      <span className="text-sm text-[var(--ink-muted)]">{label}</span>
      <span className="text-lg" style={{ fontFamily: "var(--font-label)", fontWeight: 700 }}>
        {value}
      </span>
    </div>
  );
}
