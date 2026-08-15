import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/ui/CTASection";
import { DealBrowser } from "@/components/deals/DealBrowser";
import { deals } from "@/data/deals";

export const metadata: Metadata = buildMetadata({
  title: "海外M&A案件一覧｜ASEAN・インドの買収案件をご紹介",
  description:
    "インドネシア・インド・シンガポール・ベトナム・マレーシアなど、アジア地域の海外M&A案件一覧。国・業種・規模から案件を検索できます。",
  path: "/deals",
});

export default function DealsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: "M&A案件一覧", href: "/deals" }])} />
      <Breadcrumb items={[{ label: "M&A案件一覧" }]} />
      <PageHero
        eyebrow="Deals"
        title="海外M&A案件一覧"
        description="シンガポール、ベトナム、インドネシア、インド、マレーシアなど、アジア地域を中心とした海外M&A案件を掲載しています。企業名や詳細情報は、秘密保持契約の締結後に開示します。"
      />
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <DealBrowser deals={deals} />
      </div>
      <CTASection
        title="希望条件に合う案件を相談する"
        description="掲載案件以外にも、現地パートナーと連携し、買収希望条件に沿った案件探索を行います。"
        primaryLabel="お問い合わせフォームへ"
        primaryHref="/contact"
      />
    </>
  );
}
