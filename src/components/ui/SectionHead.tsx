export function SectionHead({ index, label, title, className = "" }: { index: string; label: string; title: React.ReactNode; className?: string }) {
  return (
    <header className={`mb-14 md:mb-20 ${className}`}>
      <p className="label mb-5 flex items-center gap-3 opacity-80"><span className="inline-block h-px w-8 bg-current" />{index} — {label}</p>
      <h2 className="display h-xl max-w-5xl">{title}</h2>
    </header>
  );
}
