export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-[var(--blush)] px-[13px] py-[5px] text-[13px] text-[var(--ink)] transition-transform duration-150 ease-out hover:-translate-y-px motion-reduce:hover:translate-y-0">
      {children}
    </span>
  );
}
