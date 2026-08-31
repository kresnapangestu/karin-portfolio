type PracticeCardProps = {
  title: string;
  description: string;
  items: string[];
};

export function PracticeCard({ title, description, items }: PracticeCardProps) {
  return (
    <div>
      <h3 className="m-0 mb-3.5 text-[clamp(1.2rem,1.6vw,1.5rem)]" style={{ fontFamily: "var(--font-label)", fontWeight: 700 }}>
        {title}
      </h3>
      <p className="m-0 mb-[22px] max-w-[34ch] text-[15px] leading-[1.65] text-[var(--ink-muted)]">{description}</p>
      <ul className="m-0 flex list-none flex-col gap-[9px] p-0 text-sm text-[var(--ink)]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
