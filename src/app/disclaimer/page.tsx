import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = buildMetadata({
  title: "免責事項",
  description: "掲載情報の性質に関する免責事項について説明します。",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: "免責事項", href: "/disclaimer" }])} />
      <Breadcrumb items={[{ label: "免責事項" }]} />
      <PageHero title="免責事項" />
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-sm leading-[1.9] text-ink-secondary sm:py-20">
        <p>
          本サイトに掲載する情報は、海外M&A案件に関する一般的な情報提供を目的とするものであり、株式、事業その他の資産の取得、投資または金融商品の購入を勧誘するものではありません。
        </p>
        <p>
          掲載情報は、売り手企業、現地アドバイザーその他の関係者から提供された情報を含みます。当社は、その正確性、完全性、最新性および将来の業績を保証するものではありません。
        </p>
        <p>
          売上、利益、受注残、将来計画その他の数値は、提供資料に基づく概算値や予測値を含む場合があります。
        </p>
        <p>
          具体的な取引判断にあたっては、買い手の責任において、財務、税務、法務、事業、人事、ITその他必要なデューデリジェンスを実施し、弁護士、公認会計士、税理士その他の専門家へご相談ください。
        </p>
        <p>
          為替変動、現地法規制、政治・経済情勢、許認可、外資規制、税制その他の事情により、取引条件や企業価値が変動する可能性があります。
        </p>
      </div>
    </>
  );
}
