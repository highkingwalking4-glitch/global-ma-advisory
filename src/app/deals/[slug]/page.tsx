import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { deals, getDealBySlug } from "@/data/deals";

export function generateStaticParams() {
  return deals.map((deal) => ({ slug: deal.slug }));
}

export async function generateMetadata(
  props: PageProps<"/deals/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const deal = getDealBySlug(slug);
  if (!deal) return {};

  return buildMetadata({
    title: `${deal.country}｜${deal.title} M&A案件`,
    description: deal.summary,
    path: `/deals/${deal.slug}`,
    image: { url: deal.heroImage, alt: deal.heroImageAlt },
  });
}

export default async function DealDetailPage(
  props: PageProps<"/deals/[slug]">
) {
  const { slug } = await props.params;
  const deal = getDealBySlug(slug);
  if (!deal) notFound();

  const financialRows: { label: string; value: string }[] = [
    { label: "国・地域", value: deal.country },
    { label: "業種", value: deal.industry },
    ...(deal.revenueRange
      ? [{ label: "売上規模", value: deal.revenueRange }]
      : []),
    ...(deal.profitRange ? [{ label: "利益規模", value: deal.profitRange }] : []),
    { label: "取引形態", value: deal.transactionType },
    ...(deal.availableStake
      ? [{ label: "譲渡対象・取得可能持分", value: deal.availableStake }]
      : []),
    { label: "ステータス", value: deal.status },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "M&A案件一覧", href: "/deals" },
          { label: deal.title, href: `/deals/${deal.slug}` },
        ])}
      />
      <Breadcrumb
        items={[
          { label: "M&A案件一覧", href: "/deals" },
          { label: deal.title },
        ]}
      />

      <section className="border-b border-border bg-surface-soft">
        <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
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
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {deal.industry}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {deal.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.9] text-ink-secondary">
            {deal.summary}
          </p>
          <p className="mt-6 inline-block rounded-md border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink">
            注目ポイント：{deal.highlightPoint}
          </p>

          <div className="photo-frame relative mt-10 aspect-[21/9] overflow-hidden">
            <Image
              src={deal.heroImage}
              alt={deal.heroImageAlt}
              fill
              sizes="(min-width: 1024px) 960px, 100vw"
              className="photo-tone object-cover"
              style={{ objectPosition: deal.heroImagePosition ?? "center" }}
              priority
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-14">
            <section>
              <h2 className="text-xl font-bold text-ink">案件の特徴</h2>
              <ul className="mt-5 space-y-3">
                {deal.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-[1.8] text-ink-secondary">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">想定される買い手</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {deal.buyerProfiles.map((profile) => (
                  <li
                    key={profile}
                    className="rounded-full border border-border px-3.5 py-1.5 text-sm text-ink-secondary"
                  >
                    {profile}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">注意事項・NDA締結後の開示範囲</h2>
              <p className="mt-5 text-sm leading-[1.9] text-ink-secondary">
                本ページに掲載する情報は、海外M&A案件に関する一般的なご案内を目的としたものであり、対象企業を特定できる会社名、詳細所在地、顧客名、詳細な財務情報などは、秘密保持契約（NDA）の締結後にご案内します。掲載情報は売り手企業や現地アドバイザー等から提供された情報を含み、当社はその正確性・完全性・将来の業績を保証するものではありません。詳細は
                <a href="/disclaimer" className="underline hover:text-ink">
                  免責事項
                </a>
                もあわせてご確認ください。
              </p>
            </section>
          </div>

          <aside className="space-y-8">
            <div className="rounded-lg border border-border bg-surface p-6">
              <h2 className="text-sm font-bold text-ink">案件概要</h2>
              <dl className="mt-4 space-y-4">
                {financialRows.map((row) => (
                  <div key={row.label} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
                    <dt className="text-xs text-ink-muted">{row.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg border border-border bg-surface p-6">
              <h2 className="text-sm font-bold text-ink">この案件について相談する</h2>
              <p className="mt-2 text-sm leading-[1.8] text-ink-secondary">
                詳細資料のご案内には秘密保持契約の締結をお願いしています。まずはお気軽にお問い合わせください。
              </p>
              <Button
                href={`/contact?deal=${deal.slug}`}
                className="mt-5 w-full"
              >
                この案件について問い合わせる
              </Button>
            </div>
          </aside>
        </div>
      </div>

      <CTASection
        title="他の海外M&A案件もご覧いただけます"
        primaryLabel="案件一覧に戻る"
        primaryHref="/deals"
        secondaryLabel="買収ニーズを相談する"
        secondaryHref="/contact"
      />
    </>
  );
}
