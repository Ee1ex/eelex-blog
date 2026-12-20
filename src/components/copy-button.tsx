"use client";

import { useState } from "react";

export function CopyButton({
  value,
  label,
  copiedLabel = "已复制 ✓",
  className = "eelex-outline-button",
  stopPropagation = false,
}: {
  value: string;
  label: string;
  copiedLabel?: string;
  className?: string;
  stopPropagation?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy(event: React.MouseEvent<HTMLButtonElement>) {
    if (stopPropagation) {
      event.preventDefault();
      event.stopPropagation();
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      aria-live="polite"
      className={className}
      data-copied={copied ? "true" : undefined}
      onClick={handleCopy}
      type="button"
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
