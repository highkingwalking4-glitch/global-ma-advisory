import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, organizationJsonLd } from "@/lib/structured-data";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/ui/CTASection";
import { DealList } from "@/components/deals/DealList";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { getFeaturedDeals } from "@/data/deals";
import { articles } from "@/data/articles";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: `海外M&A案件紹介・アドバイザリー｜アジア・ASEAN企業買収を支援｜${siteConfig.companyNameShort}`,
  description:
    "シンガポール・ベトナム・インドネシア・インド・マレーシアなどアジアの海外M&A案件をご紹介。買い手視点の案件分析からデューデリジェンス、PMIまで一貫支援するクロスボーダーM&Aアドバイザリーです。",
  path: "/",
});

const REGIONS = [
  "シンガポール",
  "ベトナム",
  "インドネシア",
  "インド",
  "マレーシア",
  "タイ",
  "フィリピン",
  "その他の東南アジア・南アジア地域",
];

const SERVICES = [
  {
    title: "1．海外M&A案件のご紹介",
    description:
      "現地M&Aアドバイザー、企業オーナー、専門家などのネットワークを通じて、海外企業の譲渡・資本提携案件をご紹介します。買収目的、対象地域、業種、投資金額などを確認したうえで、条件に合う案件をご案内します。",
  },
  {
    title: "2．案件の初期分析",
    description:
      "売り手から提供された情報をそのまま紹介するのではなく、市場の成長性、収益性とキャッシュフロー、顧客・仕入先への依存度、カントリーリスク、買収後の成長余地など、買い手の視点から案件を分析します。",
  },
  {
    title: "3．売り手との面談・条件交渉",
    description:
      "初回面談の設定、質問事項の整理、条件交渉、意向表明書の作成などを支援します。言語や商習慣の違いを踏まえ、買い手と売り手の認識を調整しながら交渉を進めます。",
  },
  {
    title: "4．デューデリジェンス・契約支援",
    description:
      "国内外の専門家と連携し、財務・税務・法務・事業・人事労務・IT・環境許認可など、必要なデューデリジェンスを支援します。",
  },
  {
    title: "5．PMI・買収後の成長支援",
    description:
      "買収後100日プラン、経営管理・KPI設計、ガバナンス体制構築、月次報告体制整備、現地経営陣との役割分担、営業・商品・地域展開まで、買収目的の実現に向けて伴走します。",
  },
];

const FEATURES = [
  {
    title: "現地ネットワークを通じた案件アクセス",
    description:
      "シンガポール、ベトナム、インドネシア、インド、マレーシアなどの現地パートナーと連携し、日本国内では入手しにくい海外M&A案件へアクセスします。",
  },
  {
    title: "買い手目線の案件分析",
    description:
      "売り手の説明だけに依存せず、財務、事業、顧客、組織、法規制、買収後の運営まで含めて、買収判断上の論点を整理します。",
  },
  {
    title: "M&Aと事業運営の両面を支援",
    description:
      "企業価値評価や条件交渉だけでなく、買収後の事業計画、業務設計、経営管理、PMIまでを見据えて支援します。",
  },
  {
    title: "案件ごとに専門家チームを組成",
    description:
      "対象国・業種・取引規模に応じて、弁護士、公認会計士、税理士、現地専門家などとの連携体制を構築します。",
  },
];

const FLOW_STEPS = [
  "無料相談・買収ニーズの確認",
  "案件概要・匿名情報のご紹介",
  "秘密保持契約の締結",
  "詳細資料・財務情報の開示",
  "案件の初期分析",
  "売り手・現地FAとの面談",
  "企業価値評価・条件検討",
  "意向表明・基本合意",
  "デューデリジェンス",
  "最終契約・クロージング",
  "PMI・買収後の経営支援",
];

export default function TopPage() {
  const featuredDeals = getFeaturedDeals();

  return (
    <>
      <JsonLd data={organizationJsonLd()} />

      {/* ファーストビュー */}
      <section className="border-b border-border bg-surface-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[1.15fr_0.95fr] lg:items-center">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">
              Overseas M&A Advisory
            </p>
            <h1 className="mt-4 max-w-3xl text-[34px] font-bold leading-[1.3] tracking-tight text-ink sm:text-[44px]">
              世界の成長企業と、日本の企業・投資家をつなぐ。
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-[1.9] text-ink-secondary">
              <p>
                シンガポール、ベトナム、インドネシア、インド、マレーシア、タイ、フィリピンなど、アジアを中心とした海外M&A案件をご紹介します。
              </p>
              <p>
                海外市場への進出、現地販売網の獲得、製造拠点の確保、新規事業の立ち上げ。海外M&Aは、ゼロから事業を構築するよりも短期間で海外展開を実現できる、有力な成長戦略の一つです。
              </p>
              <p>
                当社は、現地M&Aアドバイザーや企業オーナーとのネットワークを通じて収集した案件を、日本企業・経営者・投資家の皆さまへご紹介しています。案件紹介だけでなく、初期分析、売り手面談、条件交渉、デューデリジェンス、買収後のPMIまで、海外M&Aの実行を一貫して支援します。
              </p>
            </div>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href="/deals">海外M&A案件を見る</Button>
              <Button href="/contact" variant="secondary">
                買収について相談する
              </Button>
            </div>
          </div>
          <div className="photo-frame relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/hero/home.jpg"
              alt="夕暮れのアジアの都市に建ち並ぶ金融街のスカイライン"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="photo-tone object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 対応地域 */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeading
          title="アジアを中心とした海外M&A案件を取り扱っています"
          description="主な案件対象地域は、以下のとおりです。掲載していない案件についても、買収希望地域・業種・投資金額などを伺い、現地パートナーと連携した案件探索を行います。"
        />
        <ul className="mt-8 flex flex-wrap gap-3">
          {REGIONS.map((region) => (
            <li
              key={region}
              className="rounded-full border border-border px-4 py-2 text-sm font-medium text-ink-secondary"
            >
              {region}
            </li>
          ))}
        </ul>
      </section>

      {/* 注目案件 */}
      <section className="border-t border-border bg-surface-soft">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Featured Deals"
            title="注目の海外M&A案件"
            description="現在ご紹介可能な海外M&A案件の一部を掲載しています。対象企業を特定できる会社名、顧客名、詳細所在地、詳細財務情報などは、秘密保持契約の締結後に開示します。"
          />
          <div className="mt-10">
            <DealList deals={featuredDeals} />
          </div>
          <div className="mt-10 rounded-lg border border-border bg-surface p-8 sm:p-10">
            <h3 className="text-lg font-bold text-ink">
              希望条件に沿った海外M&A案件を探索します
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-[1.9] text-ink-secondary">
              掲載案件以外にも、現地パートナーと連携し、対象国・地域、希望業種、売上・利益規模、投資可能金額、希望取得持分、買収目的、海外事業とのシナジーなど、買収希望条件に沿った案件探索を行います。まだ具体的な買収方針が固まっていない段階でもご相談いただけます。
            </p>
            <Button href="/contact" className="mt-6">
              買収ニーズを相談する
            </Button>
          </div>
        </div>
      </section>

      {/* サービス概要 */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeading
          title="海外M&Aの検討から成約後まで伴走します"
          description="当社のサービス"
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="grid gap-8 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <div key={service.title}>
                <h3 className="text-base font-bold text-ink">{service.title}</h3>
                <p className="mt-2 text-sm leading-[1.9] text-ink-secondary">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
          <div className="photo-frame relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/articles/pmi-first-100-days.jpg"
              alt="デスクの上でノートパソコンとグラフ資料を確認している様子"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="photo-tone object-cover"
            />
          </div>
        </div>
        <Button href="/services" variant="secondary" className="mt-10">
          サービスの詳細を見る
        </Button>
      </section>

      {/* 当社の特徴 */}
      <section className="border-t border-border bg-surface-soft">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading title="当社の特徴" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-border bg-surface p-6"
              >
                <h3 className="text-base font-bold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-[1.9] text-ink-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 海外M&Aの進め方 */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeading title="海外M&Aの進め方" />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FLOW_STEPS.map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5"
            >
              <span className="font-display text-sm font-bold tabular-nums text-ink-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium text-ink">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* コラム */}
      <section className="border-t border-border bg-surface-soft">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Overseas M&A Insights"
            title="海外M&Aコラム"
            description="海外企業の買収に必要となる、案件評価、企業価値、デューデリジェンス、交渉、PMI、各国市場に関する情報を発信します。"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          <Button href="/insights" variant="secondary" className="mt-10">
            海外M&Aコラムをすべて見る
          </Button>
        </div>
      </section>

      {/* 会社概要サマリー */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeading
          title="海外の成長企業と、日本の企業・投資家をつなぐ。"
          description="当社は、日本企業・経営者・投資家による海外企業の買収、資本提携、事業承継を支援するM&Aアドバイザリー事業を展開しています。現地パートナーから収集した案件情報をもとに、日本の買い手に適した案件をご紹介し、初期検討から条件交渉、デューデリジェンス、クロージング、PMIまで支援します。"
        />
        <Button href="/about" variant="secondary" className="mt-8">
          会社概要を見る
        </Button>
      </section>

      <CTASection
        title="海外M&Aについて、お気軽にご相談ください。"
        description="掲載案件の詳細確認、海外企業の買収相談、希望条件に沿った案件探索について承ります。秘密保持契約の締結後、対象企業の概要資料や財務情報をご案内します。"
        primaryLabel="お問い合わせフォームへ"
        primaryHref="/contact"
      />
    </>
  );
}
