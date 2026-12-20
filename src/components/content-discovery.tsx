"use client";

import { useMemo, useState } from "react";

import type { ContentListItem } from "../content/repository";
import type { ContentCategory } from "../content/schema";
import { filterContent } from "../content/search";
import { ContentCard, type ContentCardLayout } from "./content-card";

const categories: readonly ("全部" | ContentCategory)[] = [
  "全部",
  "文章",
  "学习笔记",
  "工具分享",
];

export function ContentDiscovery({
  items,
  defaultLayout = "list",
}: {
  items: readonly ContentListItem[];
  defaultLayout?: ContentCardLayout;
}) {
  const [category, setCategory] = useState<(typeof categories)[number]>("全部");
  const [layout, setLayout] = useState<ContentCardLayout>(defaultLayout);

  const results = useMemo(
    () => filterContent(items, { category, query: "" }),
    [category, items],
  );

  return (
    <div className="eelex-content-discovery">
      <div className="eelex-category-strip eelex-panel flex flex-wrap items-center justify-between gap-2.5 p-2">
        <div
          aria-label="内容分类"
          className="flex min-w-max items-center gap-1"
        >
          {categories.map((item) => {
            const selected = category === item;

            return (
              <button
                aria-pressed={selected}
                className={`rounded-[9px] px-3 py-1.5 text-[13px] font-medium transition-colors ${selected ? "bg-accent text-paper dark:text-canvas" : "text-muted hover:bg-surface-alt hover:text-ink"}`}
                key={item}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="flex w-full items-center justify-between gap-3 border-t border-border pt-2 sm:w-auto sm:border-t-0 sm:pt-0">
          <span className="eelex-num pl-1 text-xs text-muted">
            {results.length} 篇内容
          </span>
          <div
            aria-label="文章卡片排版切换"
            className="inline-flex gap-0.5 rounded-[9px] border border-border bg-surface-alt p-0.5"
            role="group"
          >
            <button
              aria-pressed={layout === "list"}
              className={`inline-flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-xs font-medium transition-colors ${layout === "list" ? "bg-accent text-paper dark:text-canvas" : "text-muted hover:text-ink"}`}
              onClick={() => setLayout("list")}
              title="单列长条卡片"
              type="button"
            >
              <svg
                aria-hidden="true"
                fill="none"
                height="13"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="13"
              >
                <rect height="6" rx="1.5" width="18" x="3" y="4" />
                <rect height="6" rx="1.5" width="18" x="3" y="14" />
              </svg>
              <span>单列</span>
            </button>
            <button
              aria-pressed={layout === "grid"}
              className={`inline-flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-xs font-medium transition-colors ${layout === "grid" ? "bg-accent text-paper dark:text-canvas" : "text-muted hover:text-ink"}`}
              onClick={() => setLayout("grid")}
              title="两列大卡片"
              type="button"
            >
              <svg
                aria-hidden="true"
                fill="none"
                height="13"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="13"
              >
                <rect height="8" rx="1.5" width="7.5" x="3" y="3" />
                <rect height="8" rx="1.5" width="7.5" x="13.5" y="3" />
                <rect height="8" rx="1.5" width="7.5" x="3" y="13" />
                <rect height="8" rx="1.5" width="7.5" x="13.5" y="13" />
              </svg>
              <span>两列</span>
            </button>
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {results.length} 篇内容
      </p>

      {results.length === 0 ? (
        <p className="eelex-panel mt-4 p-8 text-center text-sm text-muted">
          当前分类下暂无已发布内容，试试切换到「全部」浏览。
        </p>
      ) : (
        <div
          className={`mt-4 grid gap-4 ${layout === "grid" ? "sm:grid-cols-2" : "grid-cols-1"}`}
        >
          {results.map((item) => (
            <ContentCard item={item} key={item.slug} layout={layout} />
          ))}
        </div>
      )}
    </div>
  );
}
