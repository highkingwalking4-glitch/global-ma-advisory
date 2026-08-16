import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/analytics/Analytics";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `海外M&A案件紹介・アドバイザリー｜${siteConfig.companyNameShort}`,
    template: `%s｜${siteConfig.companyNameShort}`,
  },
  description:
    "シンガポール・ベトナム・インドネシア・インド・マレーシアなどアジアの海外M&A案件をご紹介。買い手視点の案件分析からデューデリジェンス、PMIまで一貫支援するクロスボーダーM&Aアドバイザリーです。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: siteConfig.companyNameShort,
    images: [
      {
        url: new URL(siteConfig.defaultOgImage, siteConfig.siteUrl).toString(),
        width: 1200,
        height: 630,
        alt: siteConfig.companyNameShort,
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {gaId ? <Analytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
