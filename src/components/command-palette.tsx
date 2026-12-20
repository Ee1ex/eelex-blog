"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import type { ContentListItem } from "../content/repository";
import { allSkills } from "../site/skills";

type PaletteEntry = {
  id: string;
  label: string;
  type: string;
  href: string;
  keywords: string;
};

export function CommandPalette({
  items,
  open,
  onClose,
}: {
  items: readonly ContentListItem[];
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const entries = useMemo<readonly PaletteEntry[]>(() => {
    const fixed: PaletteEntry[] = [
      {
        id: "nav-sucraft",
        label: "SU-CRAFT · SketchUp 全屋定制效率插件",
        type: "产品",
        href: "/su-craft",
        keywords: "su-craft sketchup 插件 全屋定制 微信 elx7788",
      },
      {
        id: "nav-skills",
        label: "Elx-Skill · 开源 Agent Skills 与工具目录",
        type: "Skill",
        href: "/skills",
        keywords: "elx-skill skills 开源 工具",
      },
      {
        id: "nav-guides",
        label: "实战指南 · 全部文章目录（支持双视图切换）",
        type: "指南",
        href: "/guides",
        keywords: "实战指南 文章 目录 教程",
      },
      {
        id: "nav-models",
        label: "模型推荐 · 4 大真实场景分工",
        type: "模型",
        href: "/models",
        keywords: "模型 推荐 claude gemini codex deepseek",
      },
      {
        id: "nav-about",
        label: "关于我 · B 站 / 小红书 / 抖音 / GitHub / 邮箱",
        type: "关于",
        href: "/about",
        keywords: "关于我 b站 小红书 抖音 github 邮箱 微信",
      },
      {
        id: "nav-archive",
        label: "内容归档 · 按年份与标签浏览",
        type: "归档",
        href: "/archive",
        keywords: "归档 archive 年份 标签",
      },
    ];

    const posts: PaletteEntry[] = items.map((item) => ({
      id: `post-${item.slug}`,
      label: item.title,
      type: item.category,
      href: `/content/${item.slug}`,
      keywords: `${item.title} ${item.excerpt} ${item.category} ${item.tags.join(" ")}`,
    }));

    const skills: PaletteEntry[] = allSkills.map((skill) => ({
      id: `skill-${skill.slug}`,
      label: `${skill.name} — ${skill.badge}`,
      type: "Elx-Skill",
      href: `/skills/${skill.slug}`,
      keywords: `${skill.name} ${skill.badge} ${skill.tagline}`,
    }));

    return [...fixed, ...posts, ...skills];
  }, [items]);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return entries.slice(0, 8);
    return entries.filter((entry) =>
      `${entry.label} ${entry.type} ${entry.keywords}`
        .toLowerCase()
        .includes(keyword),
    );
  }, [entries, query]);

  const safeIndex = Math.min(selectedIndex, Math.max(0, filtered.length - 1));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.classList.add("eelex-modal-open");
      requestAnimationFrame(() => {
        dialog.dataset.open = "true";
        inputRef.current?.focus();
      });
    } else {
      dialog.dataset.open = "false";
      document.body.classList.remove("eelex-modal-open");
      const timer = window.setTimeout(() => {
        if (dialog.open) dialog.close();
      }, 180);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  function navigateTo(href: string) {
    onClose();
    setQuery("");
    setSelectedIndex(0);
    router.push(href);
  }

  return (
    <dialog
      aria-label="全站快捷搜索"
      className="eelex-cmd-dialog"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      ref={dialogRef}
    >
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <svg
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-muted"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          autoComplete="off"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          onChange={(event) => {
            setQuery(event.target.value);
            setSelectedIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              onClose();
              return;
            }
            if (event.key === "ArrowDown" && filtered.length > 0) {
              event.preventDefault();
              setSelectedIndex((current) => (current + 1) % filtered.length);
            } else if (event.key === "ArrowUp" && filtered.length > 0) {
              event.preventDefault();
              setSelectedIndex(
                (current) => (current - 1 + filtered.length) % filtered.length,
              );
            } else if (event.key === "Enter") {
              event.preventDefault();
              if (filtered[safeIndex]) {
                navigateTo(filtered[safeIndex].href);
              } else if (query.trim()) {
                navigateTo(`/search?q=${encodeURIComponent(query.trim())}`);
              }
            }
          }}
          placeholder="搜索文章、SU-CRAFT、Elx-Skill、模型或关于我..."
          ref={inputRef}
          type="search"
          value={query}
        />
        <button
          className="eelex-num rounded-md border border-border bg-surface-alt px-2 py-0.5 text-[11px] text-muted hover:text-ink"
          onClick={onClose}
          type="button"
        >
          ESC
        </button>
      </div>

      <div className="max-h-80 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <div className="px-4 py-6 text-center text-sm text-muted">
            没有直接匹配的结果。
            {query.trim() ? (
              <button
                className="ml-2 underline hover:text-ink"
                onClick={() =>
                  navigateTo(`/search?q=${encodeURIComponent(query.trim())}`)
                }
                type="button"
              >
                前往搜索页查看
              </button>
            ) : null}
          </div>
        ) : (
          filtered.map((entry, index) => (
            <button
              className={`flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left text-sm transition-colors ${index === safeIndex ? "bg-surface-alt text-ink" : "text-graphite hover:bg-surface-alt"}`}
              key={entry.id}
              onClick={() => navigateTo(entry.href)}
              onMouseEnter={() => setSelectedIndex(index)}
              type="button"
            >
              <span className="truncate">{entry.label}</span>
              <span className="shrink-0 text-xs text-muted">{entry.type}</span>
            </button>
          ))
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted">
        <span>↑↓ 切换 · Enter 直达</span>
        {query.trim() ? (
          <button
            className="hover:text-ink"
            onClick={() =>
              navigateTo(`/search?q=${encodeURIComponent(query.trim())}`)
            }
            type="button"
          >
            在搜索页查看全部 →
          </button>
        ) : (
          <span className="eelex-num">Eelex Command</span>
        )}
      </div>
    </dialog>
  );
}
