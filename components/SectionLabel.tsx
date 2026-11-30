type SectionLabelProps = {
  index: string;
  children: React.ReactNode;
};

export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <p className="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-muted">
      <span className="text-ink">{index}</span>
      <span className="h-px w-8 bg-line" aria-hidden="true" />
      {children}
    </p>
  );
}
