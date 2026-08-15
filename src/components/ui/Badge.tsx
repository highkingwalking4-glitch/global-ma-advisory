type BadgeVariant = "default" | "outline";

export function Badge({
  children,
  variant = "default",
  className = "",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  const styles =
    variant === "default"
      ? "bg-surface text-accent"
      : "border border-border text-ink-secondary";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
