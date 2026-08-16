/**
 * サイト全体で共有する会社情報・連絡先。
 * 実名情報が確定したら、このファイルの値を差し替えるだけで全ページに反映される。
 */
export const siteConfig = {
  companyName: "ナクシード・コンサルティング",
  companyNameShort: "ナクシード・コンサルティング",
  representativeName: "［髙城　翔太］",
  address: "東京都大田区東六郷1-27-8",
  phone: "080-1255-6943",
  email: "naxeedcons@gmail.com",
  businessDescription:
    "海外M&A仲介、FA、買収支援、企業価値評価、PMI支援",
  serviceRegions: "東南アジア、南アジア、日本",
  targetCountries:
    "シンガポール、ベトナム、インドネシア、インド、マレーシアほか",
  languages: "日本語・英語",
  mission: "世界の成長企業と、日本の企業・経営者・投資家をつなぐ。",
  siteUrl: "https://globalma-naxeed.com", // デプロイ先確定後に差し替える
  defaultOgImage: "/images/og/default.jpg",
} as const;

export const navigation = [
  { label: "HOME", href: "/" },
  { label: "M&A案件一覧", href: "/deals" },
  { label: "サービス", href: "/services" },
  { label: "海外M&Aコラム", href: "/insights" },
  { label: "会社概要", href: "/about" },
  { label: "お問い合わせ", href: "/contact" },
] as const;

export const policyLinks = [
  { label: "プライバシーポリシー", href: "/privacy" },
  { label: "利用規約", href: "/terms" },
  { label: "免責事項", href: "/disclaimer" },
] as const;

export const headerCta = {
  label: "海外M&Aについて無料相談",
  href: "/contact",
} as const;
