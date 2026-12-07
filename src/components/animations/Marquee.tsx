export function Marquee({ text, sr, label }: { text: string; sr: string; label: string }) {
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {Array.from({ length: 3 }).map((_, i) => (
        <span key={i} className="display px-6 text-[clamp(2.2rem,6vw,5rem)] whitespace-nowrap">{text}</span>
      ))}
    </div>
  );
  return (
    <section aria-label={label} className="marquee overflow-hidden border-y border-ink bg-lime py-5 text-ink">
      <p className="sr-only">{sr}</p>
      <div className="marquee-track flex" aria-hidden>{row(true)}{row(true)}</div>
    </section>
  );
}
