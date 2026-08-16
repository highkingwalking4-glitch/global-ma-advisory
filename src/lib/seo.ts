import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export function buildMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  const url = new URL(path, siteConfig.siteUrl).toString();
  const ogImage = image ?? { url: siteConfig.defaultOgImage, alt: title };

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
      images: [
        {
          url: new URL(ogImage.url, siteConfig.siteUrl).toString(),
          width: 1200,
          height: 630,
          alt: ogImage.alt,
        },
      ],
    },
  };
}
