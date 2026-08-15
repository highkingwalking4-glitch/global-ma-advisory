"use client";

import Link from "next/link";
import { useState } from "react";
import { headerCta, navigation, siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-ink"
          onClick={() => setIsMobileOpen(false)}
        >
          {siteConfig.companyNameShort}
        </Link>

        <nav
          aria-label="グローバルナビゲーション"
          className="hidden items-center gap-8 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={headerCta.href} variant="primary" size="sm">
            {headerCta.label}
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-ink lg:hidden"
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileOpen ? "メニューを閉じる" : "メニューを開く"}
          onClick={() => setIsMobileOpen((prev) => !prev)}
        >
          <span className="sr-only">メニュー</span>
          {isMobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      <MobileNavigation
        id="mobile-navigation"
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
    </header>
  );
}
