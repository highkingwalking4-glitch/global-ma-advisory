import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd, organizationJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/ui/CTASection";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: "会社概要｜海外M&Aアドバイザリー",
  description: `海外M&Aアドバイザリーを提供する${siteConfig.companyNameShort}の会社概要・ミッション・支援方針をご紹介します。`,
  path: "/about",
});

const POLICIES = [
  "買い手の立場に立った案件分析",
  "メリットだけでなくリスクも明確に提示",
  "現地専門家との連携",
  "買収後の実行可能性を重視",
  "長期的な企業価値向上を支援",
];

const COMPANY_INFO: { label: string; value: string }[] = [
  { label: "会社名", value: siteConfig.companyName },
  { label: "代表者", value: siteConfig.representativeName },
  { label: "所在地", value: siteConfig.address },
  { label: "事業内容", value: siteConfig.businessDescription },
  { label: "対応地域", value: siteConfig.serviceRegions },
  { label: "主な対応国", value: siteConfig.targetCountries },
  { label: "対応言語", value: siteConfig.languages },
  { label: "メール", value: siteConfig.email },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ label: "会社概要", href: "/about" }])} />
      <Breadcrumb items={[{ label: "会社概要" }]} />
      <PageHero
        eyebrow="About Us"
        title="海外M&Aを、実行可能な成長戦略へ。"
        description="海外企業の買収には、言語、法制度、商習慣、会計、税務、経営管理など、国内M&Aとは異なる難しさがあります。当社は、現地パートナーと日本の買い手の間に立ち、情報の整理、リスク分析、条件交渉、実行支援を行います。案件を紹介して終わるのではなく、買収後にどのように事業を成長させるかまで踏み込んで支援することを重視しています。"
        image={{
          src: "/images/hero/about.jpg",
          alt: "成長を続けるアジアの都市のオフィス街",
        }}
      />

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Mission"
              title={siteConfig.mission}
            />
          </div>
          <div>
            <SectionHeading title="支援方針" />
            <ul className="mt-6 space-y-3">
              {POLICIES.map((policy) => (
                <li
                  key={policy}
                  className="flex gap-3 text-sm leading-[1.8] text-ink-secondary"
                >
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {policy}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-soft">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading title="会社情報" />
          <dl className="mt-8 divide-y divide-border rounded-lg border border-border bg-surface">
            {COMPANY_INFO.map((item) => (
              <div
                key={item.label}
                className="grid gap-1 px-6 py-4 sm:grid-cols-[160px_1fr] sm:items-center sm:gap-4"
              >
                <dt className="text-xs font-semibold text-ink-muted">{item.label}</dt>
                <dd className="text-sm text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeading eyebrow="Representative" title="代表者プロフィール" />
        <div className="mt-8 grid gap-8 rounded-lg border border-border bg-surface p-8 sm:grid-cols-[200px_1fr] sm:items-start">
          <div className="photo-frame relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/about/profile.jpg"
              alt={`代表者 ${siteConfig.representativeName} の写真`}
              fill
              sizes="200px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-base font-bold text-ink">{siteConfig.representativeName}</p>
            <p className="mt-4 text-sm leading-[1.9] text-ink-secondary">
              2014年に慶応義塾大学経済学部卒業後、大手空調会社に入社し経営企画業務に従事。
              2016年からKPMG FASにて、海外M&A業務に従事。
              2021年からは大手総合コンサルティングファームにてIT・業務改善中心のコンサルティングに従事。
              2026年からナクシード・コンサルティングを設立
            </p>
            <div className="mt-6">
              <p className="text-xs font-semibold text-ink-muted">実績・保有資格</p>
              <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                <li>TOEIC 920点</li>
                <li>グローバル業務対応可能</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="海外M&Aについて、お気軽にご相談ください。"
        primaryLabel="お問い合わせフォームへ"
        primaryHref="/contact"
      />
    </>
  );
}
