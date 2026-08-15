import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = buildMetadata({
  title: "利用規約",
  description: "本サイトのご利用にあたっての規約について説明します。",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: "利用規約", href: "/terms" }])} />
      <Breadcrumb items={[{ label: "利用規約" }]} />
      <PageHero title="サイト利用規約" />
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-sm leading-[1.9] text-ink-secondary sm:py-20">
        <p>
          本サイトの利用者は、本規約に同意したうえで、本サイトを利用するものとします。
        </p>
        <p>
          本サイトに掲載する案件情報、文章、画像その他のコンテンツを、当社の許可なく転載、複製、公開または第三者へ提供することを禁止します。
        </p>
        <p>
          掲載案件に関する詳細情報の開示には、秘密保持契約の締結や買い手情報の確認をお願いする場合があります。
        </p>
      </div>
    </>
  );
}
