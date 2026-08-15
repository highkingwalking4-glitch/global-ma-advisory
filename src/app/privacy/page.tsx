import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = buildMetadata({
  title: "プライバシーポリシー",
  description: "個人情報の取り扱いに関する方針について説明します。",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: "プライバシーポリシー", href: "/privacy" }])} />
      <Breadcrumb items={[{ label: "プライバシーポリシー" }]} />
      <PageHero title="個人情報保護方針" />
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-sm leading-[1.9] text-ink-secondary sm:py-20">
        <p>
          当社は、お問い合わせ、案件紹介、M&Aアドバイザリー業務等を通じて取得する個人情報を、法令および本方針に従って適切に取り扱います。
        </p>
        <p>
          取得した情報は、お問い合わせへの回答、案件のご案内、サービスの提供、契約管理、本人確認その他これらに付随する目的で利用します。
        </p>
        <p>
          法令に基づく場合を除き、ご本人の同意なく第三者へ個人情報を提供しません。
        </p>
        <p>
          個人情報の開示、訂正、削除等をご希望の場合は、お問い合わせ窓口までご連絡ください。
        </p>
      </div>
    </>
  );
}
