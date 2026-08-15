"use client";

import { useMemo, useState } from "react";
import type { Deal } from "@/data/deals";
import {
  DealFilter,
  ALL_FILTER_VALUE,
  type DealFilterValues,
} from "./DealFilter";
import { DealList } from "./DealList";

function unique(values: string[]): string[] {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, "ja"));
}

export function DealBrowser({ deals }: { deals: Deal[] }) {
  const [filters, setFilters] = useState<DealFilterValues>({
    country: ALL_FILTER_VALUE,
    industry: ALL_FILTER_VALUE,
    transactionType: ALL_FILTER_VALUE,
    status: ALL_FILTER_VALUE,
  });

  const options = useMemo(
    () => ({
      countries: unique(deals.map((deal) => deal.country)),
      industries: unique(deals.map((deal) => deal.industry)),
      transactionTypes: unique(deals.map((deal) => deal.transactionType)),
      statuses: unique(deals.map((deal) => deal.status)),
    }),
    [deals]
  );

  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      if (filters.country !== ALL_FILTER_VALUE && deal.country !== filters.country)
        return false;
      if (
        filters.industry !== ALL_FILTER_VALUE &&
        deal.industry !== filters.industry
      )
        return false;
      if (
        filters.transactionType !== ALL_FILTER_VALUE &&
        deal.transactionType !== filters.transactionType
      )
        return false;
      if (filters.status !== ALL_FILTER_VALUE && deal.status !== filters.status)
        return false;
      return true;
    });
  }, [deals, filters]);

  return (
    <div className="space-y-8">
      <DealFilter values={filters} options={options} onChange={setFilters} />
      <p className="text-sm text-ink-muted">{filteredDeals.length}件の案件</p>
      <DealList deals={filteredDeals} />
    </div>
  );
}
