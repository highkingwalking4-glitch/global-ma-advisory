import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: { src: string; alt: string; position?: string };
}) {
  return (
    <section className="border-b border-border bg-surface-soft">
      <div
        className={`mx-auto max-w-6xl px-6 py-14 sm:py-20 ${
          image ? "grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center" : ""
        }`}
      >
        <div>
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
        {image ? (
          <div className="photo-frame relative aspect-[4/3] overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="photo-tone object-cover"
              style={{ objectPosition: image.position ?? "center" }}
              priority
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
