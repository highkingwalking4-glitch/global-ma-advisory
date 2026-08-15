import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ARTICLE_CATEGORIES, articles } from "@/data/articles";

export const metadata: Metadata = buildMetadata({
  title: "海外M&Aコラム｜ASEAN・インドの企業買収に関する情報発信",
  description:
    "海外M&Aの進め方、企業価値評価、デューデリジェンス、PMIなど、クロスボーダーM&Aに役立つ情報を発信しています。",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: "海外M&Aコラム", href: "/insights" }])} />
      <Breadcrumb items={[{ label: "海外M&Aコラム" }]} />
      <PageHero
        eyebrow="Overseas M&A Insights"
        title="海外M&Aコラム"
        description="海外企業の買収に必要となる、案件評価、企業価値、デューデリジェンス、交渉、PMI、各国市場に関する情報を発信します。"
      />

      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <ul className="flex flex-wrap gap-2">
          {ARTICLE_CATEGORIES.map((category) => (
            <li
              key={category}
              className="rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-ink-secondary"
            >
              {category}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </>
  );
}
