"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { CopyButton } from "./copy-button";

const readerSizes = [
  { label: "标准", value: "16px" },
  { label: "大号", value: "17.5px" },
  { label: "紧凑", value: "15px" },
] as const;

export function ReaderToolbar({
  backHref,
  backLabel,
  crumbLabel,
  markdownSource,
}: {
  backHref: string;
  backLabel: string;
  crumbLabel: string;
  markdownSource?: string;
}) {
  const [serif, setSerif] = useState(false);
  const [sizeIndex, setSizeIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      setProgress(ratio);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--eelex-reader-font",
      serif ? "var(--eelex-font-serif)" : "var(--eelex-font-sans)",
    );
  }, [serif]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--eelex-reader-size",
      readerSizes[sizeIndex].value,
    );
  }, [sizeIndex]);

  return (
    <>
      <div
        aria-hidden="true"
        className="eelex-read-progress"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2 text-[13px] text-muted">
          <Link
            className="eelex-outline-button min-h-8 px-3 py-1"
            href={backHref}
          >
            {backLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-ink">{crumbLabel}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            className="eelex-outline-button min-h-8 px-3 py-1 text-xs"
            onClick={() => setSerif((current) => !current)}
            type="button"
          >
            {serif ? "字体：衬线" : "字体：无衬线"}
          </button>
          <button
            className="eelex-outline-button min-h-8 px-3 py-1 text-xs"
            onClick={() =>
              setSizeIndex((current) => (current + 1) % readerSizes.length)
            }
            type="button"
          >
            字号：{readerSizes[sizeIndex].label}
          </button>
          {markdownSource ? (
            <CopyButton
              className="eelex-dark-button min-h-8 px-3 py-1 text-xs"
              copiedLabel="已复制 Markdown ✓"
              label="复制 Markdown"
              value={markdownSource}
            />
          ) : null}
        </div>
      </div>
    </>
  );
}
