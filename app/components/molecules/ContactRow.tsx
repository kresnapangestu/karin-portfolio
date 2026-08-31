import { focusRing } from "../atoms/focusRing";

type ContactRowProps = {
  label: string;
  value: string;
  href: string;
};

export function ContactRow({ label, value, href }: ContactRowProps) {
  return (
    <a
      href={href}
      className={`flex items-baseline justify-between gap-5 border-b border-[rgba(250,248,245,.18)] py-4 text-[15px] text-[var(--ink-invert)] transition-[color,transform] duration-150 hover:translate-x-1 hover:text-[var(--blush)] motion-reduce:hover:translate-x-0 ${focusRing}`}
    >
      <span className="text-[13px] text-[rgba(250,248,245,.6)]">{label}</span>
      <span>{value}</span>
    </a>
  );
}
