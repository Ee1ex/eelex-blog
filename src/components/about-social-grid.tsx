"use client";

import { useState } from "react";

import { publicProfile, type SocialLinkItem } from "../site/profile";
import { triggerOpenSurvey } from "./discovery-survey";

function SocialIcon({ name }: { name: SocialLinkItem["icon"] }) {
  switch (name) {
    case "bilibili":
      return (
        <svg
          aria-hidden="true"
          fill="none"
          height="18"
          stroke="currentColor"
          strokeWidth="1.9"
          viewBox="0 0 24 24"
          width="18"
        >
          <rect height="13" rx="3" width="18" x="3" y="6" />
          <path d="m8 3 2.5 3M16 3l-2.5 3M9 11v3M15 11v3" />
        </svg>
      );
    case "xiaohongshu":
      return (
        <svg
          aria-hidden="true"
          fill="none"
          height="18"
          stroke="currentColor"
          strokeWidth="1.9"
          viewBox="0 0 24 24"
          width="18"
        >
          <rect height="16" rx="4" width="16" x="4" y="4" />
          <path d="M8 9h8M8 13h5M8 17h6" />
        </svg>
      );
    case "douyin":
      return (
        <svg
          aria-hidden="true"
          fill="none"
          height="18"
          stroke="currentColor"
          strokeWidth="1.9"
          viewBox="0 0 24 24"
          width="18"
        >
          <path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.46V7.5" />
          <path d="M14 4c1.2 2.4 3.2 3.8 6 4" />
        </svg>
      );
    case "github":
      return (
        <svg
          aria-hidden="true"
          fill="currentColor"
          height="18"
          viewBox="0 0 32 32"
          width="18"
        >
          <path d="M16 0C7.16 0 0 7.16 0 16c0 7.08 4.58 13.06 10.94 15.18.8.14 1.1-.34 1.1-.76 0-.38-.02-1.64-.02-2.98-4.02.74-5.06-.98-5.38-1.88-.18-.46-.96-1.88-1.64-2.26-.56-.3-1.36-1.04-.02-1.06 1.26-.02 2.16 1.16 2.46 1.64 1.44 2.42 3.74 1.74 4.66 1.32.14-1.04.56-1.74 1.02-2.14-3.56-.4-7.28-1.78-7.28-7.9 0-1.74.62-3.18 1.64-4.3-.16-.4-.72-2.04.16-4.24 0 0 1.34-.42 4.4 1.64 1.28-.36 2.64-.54 4-.54s2.72.18 4 .54c3.06-2.08 4.4-1.64 4.4-1.64.88 2.2.32 3.84.16 4.24 1.02 1.12 1.64 2.54 1.64 4.3 0 6.14-3.74 7.5-7.3 7.9.58.5 1.08 1.46 1.08 2.96 0 2.14-.02 3.86-.02 4.4 0 .42.3.92 1.1.76C27.42 29.06 32 23.06 32 16 32 7.16 24.84 0 16 0Z" />
        </svg>
      );
    case "email":
      return (
        <svg
          aria-hidden="true"
          fill="none"
          height="18"
          stroke="currentColor"
          strokeWidth="1.9"
          viewBox="0 0 24 24"
          width="18"
        >
          <rect height="14" rx="2" width="18" x="3" y="5" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "wechat":
      return (
        <svg
          aria-hidden="true"
          fill="none"
          height="18"
          stroke="currentColor"
          strokeWidth="1.9"
          viewBox="0 0 24 24"
          width="18"
        >
          <path d="M9 11a5 5 0 1 1 8.5 3.6L19 18l-3.4-1.2A5 5 0 0 1 9 11Z" />
          <path d="M4 13.5 3 16l2.4-.8" />
        </svg>
      );
  }
}

export function AboutSocialGrid() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(item: Extract<SocialLinkItem, { kind: "copy" }>) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(item.copyValue);
      }
    } catch {
      // Ignore clipboard failures.
    }
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  }

  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      {publicProfile.socialLinks.map((item) => {
        if (item.kind === "link") {
          return (
            <a
              className="eelex-interactive-card flex items-center justify-between gap-3 rounded-[14px] bg-surface-alt p-4"
              href={item.href}
              key={item.id}
              rel="noreferrer"
              target="_blank"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-paper text-ink shadow-[var(--eelex-shadow-panel)]">
                  <SocialIcon name={item.icon} />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink">
                    {item.label}
                  </div>
                  <div className="eelex-num truncate text-xs text-muted">
                    {item.sublabel}
                  </div>
                </div>
              </div>
              <span className="eelex-num shrink-0 text-xs whitespace-nowrap text-muted">
                访问 ↗
              </span>
            </a>
          );
        }

        const isCopied = copiedId === item.id;

        return (
          <button
            className="eelex-interactive-card flex items-center justify-between gap-3 rounded-[14px] bg-surface-alt p-4 text-left"
            key={item.id}
            onClick={() => handleCopy(item)}
            type="button"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-paper text-ink shadow-[var(--eelex-shadow-panel)]">
                <SocialIcon name={item.icon} />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-ink">
                  {item.label}
                </div>
                <div className="eelex-num truncate text-xs text-muted">
                  {item.sublabel}
                </div>
              </div>
            </div>
            <span className="eelex-num shrink-0 text-xs whitespace-nowrap text-muted">
              {isCopied ? "已复制 ✓" : "复制"}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function OpenSurveyTriggerButton() {
  return (
    <button
      className="eelex-outline-button mt-3"
      onClick={triggerOpenSurvey}
      type="button"
    >
      打开「你是怎么发现我的」小采访
    </button>
  );
}
