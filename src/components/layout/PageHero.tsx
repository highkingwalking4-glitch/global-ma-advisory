export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-border bg-surface-soft">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        {eyebrow ? (
          <p className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-[1.9] text-ink-secondary">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
