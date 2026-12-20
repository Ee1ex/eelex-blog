import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const globalStylesPath = fileURLToPath(
  new URL("../src/app/globals.css", import.meta.url),
);
const globalStyles = readFileSync(globalStylesPath, "utf8");

const semanticTokens = {
  "--eelex-color-canvas": "#eef4fb",
  "--eelex-color-surface": "#ffffff",
  "--eelex-color-ink": "#0b1220",
  "--eelex-color-graphite": "#2e3b4e",
  "--eelex-color-muted": "#505e73",
  "--eelex-color-ash": "#6b7a90",
  "--eelex-color-border": "#dbe5f1",
  "--eelex-color-accent": "#131c2b",
  "--eelex-color-focus": "#3b4b63",
  "--eelex-color-category-all": "#131c2b",
  "--eelex-color-category-article": "#263447",
  "--eelex-color-category-note": "#384a63",
  "--eelex-color-category-tool": "#2e4057",
  "--eelex-color-category-article-soft": "#eaf1fa",
  "--eelex-color-category-note-soft": "#e6eef8",
  "--eelex-color-category-tool-soft": "#e8f0f9",
  "--eelex-font-display":
    '"Geist", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif',
  "--eelex-font-sans":
    '"Geist", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif',
  "--eelex-font-mono":
    '"Geist Mono", ui-monospace, "Cascadia Code", Consolas, monospace',
  "--eelex-text-display": "clamp(2.25rem, 5vw, 3rem)",
  "--eelex-text-page-title": "clamp(2rem, 4.2vw, 2.75rem)",
  "--eelex-text-section-title": "clamp(1.25rem, 2vw, 1.5rem)",
  "--eelex-text-body": "0.875rem",
  "--eelex-text-small": "0.875rem",
  "--eelex-text-meta": "0.75rem",
  "--eelex-leading-tight": "1.15",
  "--eelex-leading-body": "1.6",
  "--eelex-space-page-inline": "clamp(0.75rem, 2vw, 1.5rem)",
  "--eelex-space-section": "clamp(3rem, 7vw, 5rem)",
  "--eelex-space-stack": "1.5rem",
  "--eelex-radius-control": "12px",
  "--eelex-radius-input": "12px",
  "--eelex-radius-panel": "20px",
  "--eelex-width-wide": "85rem",
  "--eelex-width-reading": "48rem",
  "--eelex-width-toc": "15rem",
  "--eelex-duration-fast": "120ms",
  "--eelex-duration-base": "200ms",
  "--eelex-duration-slow": "260ms",
  "--eelex-ease-standard": "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

const tailwindMappings = {
  "--color-canvas": "var(--eelex-color-canvas)",
  "--color-surface": "var(--eelex-color-surface)",
  "--color-ink": "var(--eelex-color-ink)",
  "--color-graphite": "var(--eelex-color-graphite)",
  "--color-muted": "var(--eelex-color-muted)",
  "--color-ash": "var(--eelex-color-ash)",
  "--color-border": "var(--eelex-color-border)",
  "--color-accent": "var(--eelex-color-accent)",
  "--color-focus": "var(--eelex-color-focus)",
  "--color-category-all": "var(--eelex-color-category-all)",
  "--color-category-article": "var(--eelex-color-category-article)",
  "--color-category-note": "var(--eelex-color-category-note)",
  "--color-category-tool": "var(--eelex-color-category-tool)",
  "--color-category-article-soft": "var(--eelex-color-category-article-soft)",
  "--color-category-note-soft": "var(--eelex-color-category-note-soft)",
  "--color-category-tool-soft": "var(--eelex-color-category-tool-soft)",
  "--font-sans": "var(--eelex-font-sans)",
  "--font-mono": "var(--eelex-font-mono)",
  "--font-display": "var(--eelex-font-display)",
  "--radius-control": "var(--eelex-radius-control)",
  "--radius-panel": "var(--eelex-radius-panel)",
} as const;

function normalizeValue(value: string): string {
  return value
    .replace(/\s+/g, " ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .trim();
}

function readDeclaration(name: string): string | undefined {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = globalStyles.match(
    new RegExp(`${escapedName}\\s*:\\s*([^;]+);`),
  );

  return match?.[1]?.trim();
}

function requireHexToken(name: keyof typeof semanticTokens): string {
  const value = readDeclaration(name);

  if (!value || !/^#[\da-f]{6}$/i.test(value)) {
    throw new Error(`Missing six-digit hex token: ${name}`);
  }

  return value;
}

function relativeLuminance(hex: string): number {
  const channels = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;

    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(foreground: string, background: string): number {
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);
  const lighter = Math.max(foregroundLuminance, backgroundLuminance);
  const darker = Math.min(foregroundLuminance, backgroundLuminance);

  return (lighter + 0.05) / (darker + 0.05);
}

describe("设计 token 契约（v1.2 淡蓝氛围主题）", () => {
  it("在 :root 中定义唯一的语义值", () => {
    expect(globalStyles).toContain('@import "tailwindcss";');
    expect(globalStyles).toMatch(/:root\s*{/);

    for (const [name, expectedValue] of Object.entries(semanticTokens)) {
      expect(normalizeValue(readDeclaration(name) ?? "")).toBe(
        normalizeValue(expectedValue),
      );
    }
  });

  it("通过 @theme inline 暴露 Tailwind 映射", () => {
    expect(globalStyles).toMatch(/@theme\s+inline\s*{/);

    for (const [name, expectedValue] of Object.entries(tailwindMappings)) {
      expect(normalizeValue(readDeclaration(name) ?? "")).toBe(
        normalizeValue(expectedValue),
      );
    }
  });

  it("为减少动效偏好提供全局保护", () => {
    expect(globalStyles).toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)/,
    );
    expect(globalStyles).toContain("scroll-behavior: auto !important;");
    expect(globalStyles).toContain("animation-duration: 0.01ms !important;");
    expect(globalStyles).toContain("animation-iteration-count: 1 !important;");
    expect(globalStyles).toContain("transition-duration: 0.01ms !important;");
  });

  it("使正文、弱化文字和分类色达到 WCAG AA 对比度", () => {
    const pairs = [
      ["--eelex-color-ink", "--eelex-color-canvas"],
      ["--eelex-color-muted", "--eelex-color-canvas"],
      ["--eelex-color-category-article", "--eelex-color-category-article-soft"],
      ["--eelex-color-category-note", "--eelex-color-category-note-soft"],
      ["--eelex-color-category-tool", "--eelex-color-category-tool-soft"],
    ] as const;

    for (const [foregroundName, backgroundName] of pairs) {
      const ratio = contrastRatio(
        requireHexToken(foregroundName),
        requireHexToken(backgroundName),
      );

      expect(
        ratio,
        `${foregroundName} on ${backgroundName}`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("不引入字体下载或 Tailwind 配置文件", () => {
    expect(globalStyles).not.toMatch(/@font-face/i);
    expect(globalStyles).not.toMatch(/url\(\s*["']?https?:\/\//i);

    for (const candidate of [
      "tailwind.config.js",
      "tailwind.config.cjs",
      "tailwind.config.mjs",
      "tailwind.config.ts",
    ]) {
      expect(existsSync(resolve(projectRoot, candidate))).toBe(false);
    }
  });
});
