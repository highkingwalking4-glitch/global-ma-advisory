import Link from "next/link";
import { navigation, policyLinks, siteConfig } from "@/data/siteConfig";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-soft">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-base font-bold text-ink">
              {siteConfig.companyNameShort}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-[1.9] text-ink-muted">
              世界の成長企業と、日本の企業・投資家をつなぐ海外M&Aアドバイザリー。
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-ink">メニュー</p>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-muted hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-ink">ポリシー</p>
            <ul className="mt-4 space-y-2.5">
              {policyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-muted hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="text-sm text-ink-muted">反社会的勢力排除方針</li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-ink">お問い合わせ</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>Email：{siteConfig.email}</li>
              <li>所在地：{siteConfig.address}</li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-border pt-6 text-xs text-ink-faint">
          © {year} {siteConfig.companyNameShort}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
