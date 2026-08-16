import Image from "next/image";
import Link from "next/link";
import type { Deal } from "@/data/deals";
import { Badge } from "@/components/ui/Badge";

export function DealCard({ deal }: { deal: Deal }) {
  return (
    <Link
      href={`/deals/${deal.slug}`}
      className="group flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 transition-colors hover:border-border-strong"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline">{deal.code}</Badge>
        <Badge
          variant="outline"
          icon={
            <Image
              src={deal.flagImage}
              alt=""
              width={16}
              height={12}
              className="flag-icon"
            />
          }
        >
          {deal.country}
        </Badge>
        <Badge>{deal.status}</Badge>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
          {deal.industry}
        </p>
        <h3 className="mt-2 text-lg font-bold text-ink group-hover:underline">
          {deal.title}
        </h3>
      </div>

      <p className="line-clamp-3 text-sm leading-[1.8] text-ink-secondary">
        {deal.summary}
      </p>

      <dl className="grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
        {deal.revenueRange ? (
          <div>
            <dt className="text-xs text-ink-muted">売上規模</dt>
            <dd className="mt-0.5 font-medium text-ink">{deal.revenueRange}</dd>
          </div>
        ) : null}
        <div>
          <dt className="text-xs text-ink-muted">取引形態</dt>
          <dd className="mt-0.5 font-medium text-ink">{deal.transactionType}</dd>
        </div>
      </dl>

      <p className="text-sm font-semibold text-ink">
        詳細を見る
        <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-1">
          →
        </span>
      </p>
    </Link>
  );
}
