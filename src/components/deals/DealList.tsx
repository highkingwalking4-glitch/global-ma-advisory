import type { Deal } from "@/data/deals";
import { DealCard } from "./DealCard";

export function DealList({ deals }: { deals: Deal[] }) {
  if (deals.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-surface-soft p-12 text-center">
        <p className="text-sm text-ink-muted">
          条件に合致する案件が見つかりませんでした。絞り込み条件を変更するか、お問い合わせよりご希望の条件をお知らせください。
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {deals.map((deal) => (
        <DealCard key={deal.id} deal={deal} />
      ))}
    </div>
  );
}
