import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { deals } from "@/data/deals";
import { articles } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/deals",
    "/services",
    "/about",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
  ];

  const staticEntries = staticPaths.map((path) => ({
    url: new URL(path, siteConfig.siteUrl).toString(),
    lastModified: new Date(),
  }));

  const dealEntries = deals.map((deal) => ({
    url: new URL(`/deals/${deal.slug}`, siteConfig.siteUrl).toString(),
    lastModified: new Date(deal.publishedAt),
  }));

  const articleEntries = articles.map((article) => ({
    url: new URL(`/insights/${article.slug}`, siteConfig.siteUrl).toString(),
    lastModified: new Date(article.updatedAt ?? article.publishedAt),
  }));

  return [...staticEntries, ...dealEntries, ...articleEntries];
}
