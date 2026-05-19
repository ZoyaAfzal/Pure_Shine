export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-brand-600">
      <span className="h-px w-8 bg-brand-600/60" />
      {children}
    </div>
  );
}
