import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/data/articles";
import { Badge } from "@/components/ui/Badge";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 transition-colors hover:border-border-strong"
    >
      {article.thumbnail ? (
        <div className="photo-frame relative h-32 overflow-hidden rounded-md">
          <Image
            src={article.thumbnail}
            alt={article.thumbnailAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
            className="photo-tone object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="flex h-32 items-center justify-center rounded-md border border-border bg-surface-soft"
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path
              d="M6 8h20l8 8v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z"
              stroke="var(--color-ink-faint)"
              strokeWidth="1.5"
            />
            <path
              d="M26 8v8h8"
              stroke="var(--color-ink-faint)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      )}

      <Badge variant="outline">{article.category}</Badge>

      <h3 className="text-lg font-bold text-ink group-hover:underline">
        {article.title}
      </h3>
      <p className="line-clamp-2 text-sm leading-[1.8] text-ink-secondary">
        {article.excerpt}
      </p>
      <time
        dateTime={article.publishedAt}
        className="mt-auto text-xs text-ink-muted"
      >
        {article.publishedAt}
      </time>
    </Link>
  );
}
