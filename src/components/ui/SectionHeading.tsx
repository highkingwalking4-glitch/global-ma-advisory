export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow ? (
        <p
          className={`font-display text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-[1.9] text-ink-secondary ${
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
