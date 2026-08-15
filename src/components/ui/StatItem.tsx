export function StatItem({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="border-l border-border pl-5">
      <p className="font-display text-3xl font-bold tabular-nums text-ink sm:text-4xl">
        {value}
      </p>
      <p className="mt-1 text-sm text-ink-muted">{label}</p>
    </div>
  );
}
