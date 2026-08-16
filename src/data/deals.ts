export type Deal = {
  id: string;
  slug: string;
  code: string; // 案件番号表示用(例: "案件01")
  title: string;
  country: string;
  region: string;
  industry: string;
  summary: string;
  revenueRange?: string;
  profitRange?: string;
  transactionType: string;
  availableStake?: string;
  status: string;
  highlights: string[];
  buyerProfiles: string[];
  highlightPoint: string;
  featured: boolean;
  publishedAt: string;
  /** 実在案件と区別するための管理フラグ。実在案件を追加する場合はfalseにする。 */
  isSample: true;
  /** ISO 3166-1 alpha-2 国コード（小文字）。国旗アイコンの表示に使用。 */
  countryCode: string;
  /** 国旗画像のパス（public/images/flags/ 配下のSVG） */
  flagImage: string;
  /** 案件詳細ページのメインビジュアル画像パス */
  heroImage: string;
  heroImageAlt: string;
  /** 画像のトリミング位置調整用（CSS object-position）。縦位置写真など既定のcenterで不自然な場合に指定 */
  heroImagePosition?: string;
};

export const REGIONS = ["東南アジア", "南アジア"] as const;

export const deals: Deal[] = [
  {
    id: "energy-services-indonesia",
    slug: "energy-services-indonesia",
    code: "案件01",
    title: "エネルギー関連総合サービスグループ",
    country: "インドネシア",
    region: "東南アジア",
    industry: "エネルギーサービス・人材・ソフトウェア",
    summary:
      "エネルギー業界向けの専門人材供給、技術コンサルティング、ソフトウェア販売、設備検査を展開する企業グループです。",
    revenueRange: "約2,400万米ドル",
    profitRange: "営業利益 約150万米ドル",
    transactionType: "株式譲渡",
    availableStake: "最大100％",
    status: "売却検討中",
    highlights: [
      "20年以上の事業実績",
      "600名を超える専門技術者ネットワーク",
      "国営・外資系エネルギー企業との取引基盤",
      "2,500万米ドル超の受注残",
      "高収益なソフトウェア・技術コンサルティング事業を拡大中",
      "石油・ガスに加え、地熱、CCS・CCUS分野への展開余地",
    ],
    buyerProfiles: [
      "エネルギー関連企業",
      "エンジニアリング会社",
      "人材サービス会社",
      "産業向けソフトウェア会社",
      "ASEAN進出を検討する事業会社",
      "海外投資を行うファンド",
    ],
    highlightPoint: "受注残 × 優良顧客基盤 × 高収益事業への転換",
    featured: true,
    publishedAt: "2026-06-01",
    isSample: true,
    countryCode: "id",
    flagImage: "/images/flags/id.svg",
    heroImage: "/images/deals/energy-services-indonesia.jpg",
    heroImageAlt: "太陽光発電施設で技術者とコンサルタントが設備を確認している様子",
  },
  {
    id: "edible-oil-india",
    slug: "edible-oil-india",
    code: "案件02",
    title: "老舗食用油メーカー・消費財ブランド",
    country: "インド",
    region: "南アジア",
    industry: "食品製造・FMCG",
    summary:
      "食用油の製造設備、複数の自社ブランド、地域販売網を持つインドの食品メーカーグループです。",
    revenueRange: "約8,000万米ドル",
    profitRange: "税引前利益 約270万米ドル",
    transactionType: "株式譲渡・資本提携",
    availableStake: "非上場会社100％、上場会社最大75％",
    status: "売却検討中",
    highlights: [
      "長年にわたり構築された地域ブランド",
      "複数ブランド・多数SKUを保有",
      "自社製造設備と品質管理体制",
      "卸売、小売、業務用、D2Cの販売チャネル",
      "インド国内での販売拡大余地",
      "プレミアム商品、輸出、OEM受託への展開可能性",
    ],
    buyerProfiles: [
      "食品メーカー",
      "総合商社・食品商社",
      "消費財メーカー",
      "インド進出を検討する日本企業",
      "FMCG領域の投資ファンド",
    ],
    highlightPoint: "ブランド × 製造設備 × 地域販売網",
    featured: true,
    publishedAt: "2026-05-20",
    isSample: true,
    countryCode: "in",
    flagImage: "/images/flags/in.svg",
    heroImage: "/images/deals/edible-oil-india.jpg",
    heroImageAlt: "衛生管理された食品パッケージング工場のライン作業の様子",
  },
  {
    id: "saas-singapore",
    slug: "saas-singapore",
    code: "案件03",
    title: "法人向け業務管理SaaS企業",
    country: "シンガポール",
    region: "東南アジア",
    industry: "BtoB SaaS・業務システム",
    summary:
      "東南アジアの中小企業向けに、受発注、請求、在庫、顧客管理などを提供するクラウド型業務管理サービスです。",
    transactionType: "株式譲渡・資本提携",
    availableStake: "過半数から100％を想定",
    status: "詳細確認中",
    highlights: [
      "月額課金による継続収益",
      "英語を中心とした多言語対応",
      "シンガポールを起点としたASEAN展開",
      "API連携や周辺機能の拡張余地",
      "日本企業の海外拠点向けサービスとしての活用可能性",
    ],
    buyerProfiles: [
      "業務ソフトウェア会社",
      "SIer・ITコンサルティング会社",
      "会計・決済サービス会社",
      "ASEAN市場への進出を検討する企業",
      "SaaS投資を行うファンド",
    ],
    highlightPoint: "継続課金 × ASEAN顧客基盤 × プロダクト拡張性",
    featured: true,
    publishedAt: "2026-05-10",
    isSample: true,
    countryCode: "sg",
    flagImage: "/images/flags/sg.svg",
    heroImage: "/images/deals/saas-singapore.jpg",
    heroImageAlt: "ノートパソコンでソフトウェア開発を行うエンジニアの手元",
    heroImagePosition: "center 30%",
  },
  {
    id: "precision-parts-vietnam",
    slug: "precision-parts-vietnam",
    code: "案件04",
    title: "日系企業との取引実績を持つ精密部品メーカー",
    country: "ベトナム",
    region: "東南アジア",
    industry: "製造業・精密加工",
    summary:
      "自動車、産業機械、電機分野向けに精密加工部品を製造するベトナム企業です。",
    transactionType: "株式譲渡",
    availableStake: "過半数から100％を想定",
    status: "詳細確認中",
    highlights: [
      "日系企業との取引実績",
      "工場、設備、技術者を保有",
      "品質管理・検査体制を整備",
      "ベトナム国内の人材・製造コストを活用",
      "日本企業からの受注拡大余地",
      "設備増強による生産能力拡大が可能",
    ],
    buyerProfiles: [
      "自動車部品メーカー",
      "産業機械メーカー",
      "電機・電子部品メーカー",
      "商社",
      "ベトナムに製造拠点を求める日本企業",
    ],
    highlightPoint: "製造拠点 × 技術人材 × 日系顧客との取引基盤",
    featured: true,
    publishedAt: "2026-04-28",
    isSample: true,
    countryCode: "vn",
    flagImage: "/images/flags/vn.svg",
    heroImage: "/images/deals/precision-parts-vietnam.jpg",
    heroImageAlt: "精密加工機（CNC）で小型部品を加工している様子",
    heroImagePosition: "center 35%",
  },
  {
    id: "healthcare-distribution-malaysia",
    slug: "healthcare-distribution-malaysia",
    code: "案件05",
    title: "医療・ヘルスケア製品の販売会社",
    country: "マレーシア",
    region: "東南アジア",
    industry: "医療・ヘルスケア流通",
    summary:
      "病院、クリニック、薬局などに対して、医療消耗品やヘルスケア関連製品を販売する企業です。",
    transactionType: "株式譲渡・資本提携",
    availableStake: "過半数から100％を想定",
    status: "詳細確認中",
    highlights: [
      "医療機関との継続的な取引関係",
      "海外メーカーとの代理店契約",
      "規制対応や販売許認可に関する知見",
      "マレーシア国内の販売ネットワーク",
      "日本製医療・介護用品の販売余地",
      "周辺ASEAN諸国への展開可能性",
    ],
    buyerProfiles: [
      "医療機器メーカー",
      "ヘルスケア関連企業",
      "医薬品・医療用品商社",
      "ASEAN進出を検討する日本企業",
      "ヘルスケア分野の投資ファンド",
    ],
    highlightPoint: "医療機関ネットワーク × 販売許認可 × ASEAN展開",
    featured: true,
    publishedAt: "2026-04-15",
    isSample: true,
    countryCode: "my",
    flagImage: "/images/flags/my.svg",
    heroImage: "/images/deals/healthcare-distribution-malaysia.jpg",
    heroImageAlt: "新しく整備された病院病棟の内部",
  },
];

export function getDealBySlug(slug: string): Deal | undefined {
  return deals.find((deal) => deal.slug === slug);
}

export function getFeaturedDeals(): Deal[] {
  return deals.filter((deal) => deal.featured);
}
