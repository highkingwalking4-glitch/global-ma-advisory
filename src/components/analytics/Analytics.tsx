"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";

const CONSENT_KEY = "ga-consent";
const CONSENT_EVENT = "ga-consent-change";

type Consent = "unknown" | "granted" | "denied";

function readConsent(): Consent {
  const stored = window.localStorage.getItem(CONSENT_KEY);
  return stored === "granted" || stored === "denied" ? stored : "unknown";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getServerSnapshot(): Consent {
  return "unknown";
}

export function Analytics({ gaId }: { gaId: string }) {
  const consent = useSyncExternalStore(subscribe, readConsent, getServerSnapshot);

  const handleChoice = (choice: "granted" | "denied") => {
    window.localStorage.setItem(CONSENT_KEY, choice);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <>
      {consent === "granted" ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      ) : null}

      {consent === "unknown" ? (
        <div
          role="region"
          aria-label="Cookie利用に関する同意"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface px-6 py-4 shadow-elevated"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-sm leading-[1.7] text-ink-secondary">
              当サイトはアクセス解析のためCookieを使用します。詳細は
              <a href="/privacy" className="underline hover:text-ink">
                プライバシーポリシー
              </a>
              をご確認ください。
            </p>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => handleChoice("denied")}
                className="rounded-md border border-border px-4 py-2 text-sm font-medium text-ink-secondary hover:border-border-strong"
              >
                拒否する
              </button>
              <button
                type="button"
                onClick={() => handleChoice("granted")}
                className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-contrast hover:bg-accent-active"
              >
                同意する
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
