import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = new URL(path, siteConfig.siteUrl).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.companyNameShort,
      locale: "ja_JP",
      type: "website",
    },
  };
}
