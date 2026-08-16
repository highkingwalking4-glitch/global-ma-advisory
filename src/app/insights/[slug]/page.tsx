import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, articleJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { CTASection } from "@/components/ui/CTASection";
import { renderMarkdown } from "@/lib/markdown";
import { articles, getArticleBySlug } from "@/data/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(
  props: PageProps<"/insights/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    image: article.heroImage
      ? { url: article.heroImage, alt: article.heroImageAlt ?? article.title }
      : undefined,
  });
}

export default async function InsightDetailPage(
  props: PageProps<"/insights/[slug]">
) {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const otherArticles = articles.filter((item) => item.slug !== article.slug);

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.excerpt,
          path: `/insights/${article.slug}`,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          author: article.author,
          image: article.heroImage,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "海外M&Aコラム", href: "/insights" },
          { label: article.title, href: `/insights/${article.slug}` },
        ])}
      />
      <Breadcrumb
        items={[
          { label: "海外M&Aコラム", href: "/insights" },
          { label: article.title },
        ]}
      />

      <article className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
        <Badge variant="outline">{article.category}</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {article.title}
        </h1>
        <time dateTime={article.publishedAt} className="mt-4 block text-xs text-ink-muted">
          {article.publishedAt}
          {article.author ? `｜${article.author}` : ""}
        </time>

        {article.heroImage ? (
          <div className="photo-frame relative mt-8 aspect-[3/2] overflow-hidden">
            <Image
              src={article.heroImage}
              alt={article.heroImageAlt ?? article.title}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="photo-tone object-cover"
              priority
            />
          </div>
        ) : null}

        <div className="mt-10">{renderMarkdown(article.body)}</div>
      </article>

      {otherArticles.length > 0 ? (
        <section className="border-t border-border bg-surface-soft">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <h2 className="text-xl font-bold text-ink">他のコラムを見る</h2>
            <ul className="mt-6 space-y-4">
              {otherArticles.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/insights/${item.slug}`}
                    className="text-sm font-medium text-ink underline-offset-4 hover:underline"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CTASection
        title="海外M&Aについて、お気軽にご相談ください。"
        primaryLabel="お問い合わせフォームへ"
        primaryHref="/contact"
      />
    </>
  );
}
