import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "海外M&Aアドバイザリーサービス｜クロスボーダーM&A仲介・PMI支援",
  description:
    "海外企業買収の案件探索、買い手FA支援、デューデリジェンス、PMIまで一貫支援。海外M&Aアドバイザリーサービスの内容をご紹介します。",
  path: "/services",
});

const SERVICE_ITEMS = [
  {
    title: "買収案件の探索・紹介",
    description:
      "対象国、業種、投資金額、買収目的などを整理し、現地パートナーを通じて案件を探索します。",
  },
  {
    title: "買い手FA支援",
    description:
      "買い手の立場から、案件評価、企業価値算定、条件交渉、意向表明書作成などを支援します。",
  },
  {
    title: "クロスボーダーM&A仲介",
    description:
      "買い手と売り手の間に立ち、情報開示、面談調整、条件交渉、取引全体の進行を支援します。",
  },
  {
    title: "デューデリジェンス支援",
    description:
      "対象国の専門家と連携し、財務、法務、税務、事業、労務、ITなどの調査を支援します。",
  },
  {
    title: "PMI支援",
    description:
      "買収後100日プラン、経営管理、ガバナンス、KPI、月次報告、組織統合などを支援します。",
  },
];

const FLOW_STEPS = [
  { step: "01", content: "無料相談・買収ニーズの確認" },
  { step: "02", content: "案件概要・匿名情報のご紹介" },
  { step: "03", content: "秘密保持契約の締結" },
  { step: "04", content: "詳細資料・財務情報の開示" },
  { step: "05", content: "案件の初期分析" },
  { step: "06", content: "売り手・現地FAとの面談" },
  { step: "07", content: "企業価値評価・条件検討" },
  { step: "08", content: "意向表明・基本合意" },
  { step: "09", content: "デューデリジェンス" },
  { step: "10", content: "最終契約・クロージング" },
  { step: "11", content: "PMI・買収後の経営支援" },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: "サービス", href: "/services" }])} />
      <Breadcrumb items={[{ label: "サービス" }]} />
      <PageHero
        eyebrow="Services"
        title="海外M&Aアドバイザリーサービス"
        description="当社は、海外M&A案件の探索から、初期分析、交渉、デューデリジェンス、クロージング、PMIまでを支援します。"
        image={{
          src: "/images/hero/services.jpg",
          alt: "夕暮れのコンテナターミナルに並ぶガントリークレーン",
        }}
      />

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-8 sm:grid-cols-2">
          {SERVICE_ITEMS.map((item) => (
            <div key={item.title} className="rounded-lg border border-border bg-surface p-7">
              <h2 className="text-lg font-bold text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-[1.9] text-ink-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface-soft">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading title="海外M&Aの進め方" />
          <ol className="mt-10 space-y-3">
            {FLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex items-center gap-5 rounded-lg border border-border bg-surface px-5 py-4"
              >
                <span className="font-display text-sm font-bold tabular-nums text-ink-muted">
                  {item.step}
                </span>
                <span className="text-sm font-medium text-ink">{item.content}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        title="サービスについて相談する"
        primaryLabel="お問い合わせフォームへ"
        primaryHref="/contact"
      />
    </>
  );
}
