import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import RootLayout from "../src/app/layout";
import { useMDXComponents } from "../mdx-components";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn() }),
}));

describe("应用壳", () => {
  it("提供中文根结构、ELX 徽标、六频道主导航、动态波浪背景、小采访与页脚", () => {
    const markup = renderToStaticMarkup(
      <RootLayout>
        <main id="main-content">内容</main>
      </RootLayout>,
    );

    expect(markup).toContain('<html lang="zh-CN">');
    expect(markup).toContain('href="#main-content"');
    expect(markup).toContain("eelex-ambient-waves");
    expect(markup).toContain("eelex-brand-logo");
    expect(markup).toContain("eelex-site-header");
    expect(markup).toContain("eelex-site-nav");
    expect(markup).toContain("eelex-survey-card");
    expect(markup).toContain("eelex-site-footer");
    expect(markup).toContain('href="/">首页</a>');
    expect(markup).toContain('href="/su-craft">SU-CRAFT</a>');
    expect(markup).toContain('href="/skills">Elx-Skill</a>');
    expect(markup).toContain('href="/guides">实战指南</a>');
    expect(markup).toContain('href="/models">模型推荐</a>');
    expect(markup).toContain('href="/about">关于我</a>');
    expect(markup).not.toContain('href="/lab"');
    expect(markup).toContain('href="/rss.xml">RSS</a>');
    expect(markup).toContain("© 2026 Eelex Blog");
    expect(markup).not.toContain("Eelex Code Hub");
  });

  it("提供空的全局 MDX 组件映射", () => {
    expect(useMDXComponents()).toEqual({});
  });
});
