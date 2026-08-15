"use client";

import Link from "next/link";
import { headerCta, navigation } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";

export function MobileNavigation({
  id,
  isOpen,
  onClose,
}: {
  id: string;
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <nav
      id={id}
      aria-label="モバイルナビゲーション"
      hidden={!isOpen}
      className="border-t border-border bg-surface px-6 py-6 lg:hidden"
    >
      <ul className="flex flex-col gap-1">
        {navigation.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onClose}
              className="block rounded-md px-2 py-3 text-base font-medium text-ink-secondary hover:bg-surface-soft hover:text-ink"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <Button
        href={headerCta.href}
        onClick={onClose}
        className="mt-4 w-full"
      >
        {headerCta.label}
      </Button>
    </nav>
  );
}
