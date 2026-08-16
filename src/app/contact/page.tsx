import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { deals } from "@/data/deals";

export const metadata: Metadata = buildMetadata({
  title: "お問い合わせ｜海外M&Aに関するご相談",
  description:
    "掲載案件の詳細確認、海外企業の買収相談、FA・専門家連携のご相談を承ります。秘密保持契約締結後、案件の詳細資料をご案内します。",
  path: "/contact",
});

const CONSULTATION_TOPICS = [
  "掲載案件について詳しく知りたい",
  "海外M&A案件を探している",
  "海外企業の買収を検討している",
  "ASEAN市場へ進出したい",
  "海外企業との資本提携を検討している",
  "日本企業への売却を希望する海外案件を紹介したい",
  "海外M&AのFA・専門家として連携したい",
];

export default async function ContactPage(props: PageProps<"/contact">) {
  const searchParams = await props.searchParams;
  const dealParam = searchParams?.deal;
  const initialDealSlug = typeof dealParam === "string" ? dealParam : undefined;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: "お問い合わせ", href: "/contact" }])} />
      <Breadcrumb items={[{ label: "お問い合わせ" }]} />
      <PageHero
        eyebrow="Contact"
        title="海外M&Aについて、お気軽にご相談ください。"
        description="掲載案件の詳細確認、海外企業の買収相談、希望条件に沿った案件探索について承ります。秘密保持契約の締結後、対象企業の概要資料や財務情報をご案内します。"
        image={{
          src: "/images/hero/contact.jpg",
          alt: "見上げたガラスカーテンウォールのオフィスビル",
        }}
      />

      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-16 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="text-lg font-bold text-ink">ご相談いただける内容</h2>
          <ul className="mt-5 space-y-3">
            {CONSULTATION_TOPICS.map((topic) => (
              <li key={topic} className="flex gap-3 text-sm leading-[1.8] text-ink-secondary">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {topic}
              </li>
            ))}
          </ul>
        </div>

        <ContactForm deals={deals} initialDealSlug={initialDealSlug} />
      </div>
    </>
  );
}
