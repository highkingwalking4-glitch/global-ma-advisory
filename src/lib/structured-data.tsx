import { siteConfig } from "@/data/siteConfig";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    description:
      "海外M&A案件の紹介およびM&Aコンサルティングサービスを提供するアドバイザリー",
  };
}

export function breadcrumbJsonLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "HOME", href: "/" }, ...items].map(
      (item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        item: new URL(item.href, siteConfig.siteUrl).toString(),
      })
    ),
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  publishedAt,
  updatedAt,
  author,
  image,
}: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
  author?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: new URL(path, siteConfig.siteUrl).toString(),
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    ...(image ? { image: [new URL(image, siteConfig.siteUrl).toString()] } : {}),
    author: {
      "@type": "Organization",
      name: author ?? siteConfig.companyNameShort,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyNameShort,
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
