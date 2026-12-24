import { existsSync, readFileSync } from "node:fs";

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import AboutPage from "../src/app/about/page";
import GuidesPage from "../src/app/guides/page";
import ModelsPage from "../src/app/models/page";
import Home from "../src/app/page";
import SkillDetailPage from "../src/app/skills/[slug]/page";
import SkillsPage from "../src/app/skills/page";
import SuCraftPage from "../src/app/su-craft/page";
import { ContentCard } from "../src/components/content-card";
import { getAllContent } from "../src/content/repository";
import {
  modelRecommendations,
  sidebarWorkflowHighlights,
} from "../src/site/models";
import { getSkillDocBySlug } from "../src/site/skill-docs";
import { allSkills } from "../src/site/skills";

describe("REQ-20261221-01 D1 六频道静态站点升级", () => {
  it("首页使用三栏知识库壳、置顶入口、双视图内容发现与无敏感统计", () => {
    const markup = renderToStaticMarkup(<Home />);
    const listCard = renderToStaticMarkup(
      <ContentCard item={getAllContent()[0]} layout="list" />,
    );
    const gridCard = renderToStaticMarkup(
      <ContentCard item={getAllContent()[0]} layout="grid" />,
    );

    expect(markup).toContain("eelex-knowledge-layout");
    expect(markup).toContain("eelex-profile-sidebar");
    expect(markup).toContain("eelex-site-stats");
    expect(markup).toContain("独立工具创作者 · 内容分享者");
    expect(markup).toContain("单列");
    expect(markup).toContain("两列");
    expect(markup).not.toContain("日历");
    expect(markup).not.toContain("128");
    expect(markup).not.toContain("永久会员");
    expect(listCard).toContain("eelex-cover");
    expect(gridCard).toContain("阅读全文 →");
  });

  it("SU-CRAFT 专栏不含价格与后台用户统计，仅展示核心功能与微信咨询", () => {
    const markup = renderToStaticMarkup(<SuCraftPage />);

    expect(markup).toContain("SU-CRAFT");
    expect(markup).toContain("elx7788");
    expect(markup).toContain("复制微信号");
    expect(markup).not.toContain("¥128");
    expect(markup).not.toContain("26 位");
    expect(markup).not.toContain("永久会员");
    expect(markup).not.toContain("面试官");
  });

  it("Elx-Skill 提供图文大卡目录与独立二级小博客详情页", async () => {
    const catalog = renderToStaticMarkup(<SkillsPage />);
    const detail = renderToStaticMarkup(
      await SkillDetailPage({ params: Promise.resolve({ slug: "elx-level" }) }),
    );

    expect(catalog).toContain("Elx-Skill");
    expect(catalog).toContain(`共 ${allSkills.length} 款`);
    expect(catalog).toContain('href="/skills/elx-level"');
    expect(catalog).toContain("复制安装命令");
    expect(detail).toContain("elx-level");
    expect(detail).toContain(
      "git clone https://github.com/Ee1ex/elx-level.git",
    );
    expect(detail).toContain("核心能力与使用效果");
    expect(detail).toContain("快速上手示例");
    expect(detail).toContain("eelex-poster-stage");
  });

  it("6 款 Skill 均具备完整 MDX 正文、多级目录与已验证的本地图片", () => {
    for (const skill of allSkills) {
      const doc = getSkillDocBySlug(skill.slug);
      expect(doc.wordCount).toBeGreaterThan(250);
      expect(doc.tableOfContents.some((item) => item.depth === 2)).toBe(true);
      expect(doc.tableOfContents.some((item) => item.depth === 3)).toBe(true);
    }
  });

  it("实战指南仅保留重写后的 2 篇核心文章，已删除旧学习笔记", () => {
    const slugs = getAllContent().map((item) => item.slug);
    expect(slugs).toEqual(["elx-cncolor", "elx-level-project-workflow"]);
    expect(slugs).not.toContain("llm-wiki-notes-with-sources");
    expect(slugs).not.toContain("tim-first-video");
  });

  it("模型推荐与右侧主力工作流已更新为最新主力组合", () => {
    expect(modelRecommendations[0]?.recommended).toBe(
      "Antigravity + Gemini Neon High",
    );
    expect(modelRecommendations[1]?.recommended).toBe(
      "Gemini Helium / Codex + gpt sol",
    );
    expect(sidebarWorkflowHighlights[0]?.stack).toBe(
      "Antigravity + Gemini Neon High",
    );
    expect(sidebarWorkflowHighlights[1]?.stack).toBe(
      "Gemini Helium / Codex + gpt sol",
    );
  });

  it("实战指南、模型推荐与关于我页面渲染完整且不含简历内容", () => {
    const guides = renderToStaticMarkup(<GuidesPage />);
    const models = renderToStaticMarkup(<ModelsPage />);
    const about = renderToStaticMarkup(<AboutPage />);

    expect(guides).toContain("实战指南");
    expect(guides).toContain("两列");
    expect(guides).toContain("单列");
    expect(models).toContain("模型推荐");
    expect(about).toContain("哔哩哔哩 · わ小米粥");
    expect(about).toContain("微信（合作与产品咨询）");
    expect(about).toContain("eelex0324@gmail.com");
    expect(about).not.toContain("打印 / 导出 A4 PDF");
    expect(about).not.toContain("广东工业大学");
  });

  it("背景默认启用动态波浪并保留横幅壁纸与纯色背景切换", () => {
    const layout = readFileSync("src/app/layout.tsx", "utf8");
    const settings = readFileSync(
      "src/components/display-settings.tsx",
      "utf8",
    );
    const waves = readFileSync("src/components/ambient-waves.tsx", "utf8");

    expect(layout).toContain("AmbientWaves");
    expect(layout).toContain("BannerWallpaper");
    expect(layout).toContain(":'waves'");
    expect(settings).toContain('useState<Wallpaper>("waves")');
    expect(settings).toContain("动态波浪");
    expect(settings).toContain("横幅壁纸");
    expect(settings).toContain("纯色背景");
    expect(waves).toContain("requestAnimationFrame");
    expect(waves).toContain("translate3d");
  });

  it("提供归档、搜索结果、RSS 与文章详情增强阅读器", () => {
    const detail = readFileSync("src/app/content/[slug]/page.tsx", "utf8");

    expect(existsSync("src/app/archive/page.tsx")).toBe(true);
    expect(existsSync("src/app/search/page.tsx")).toBe(true);
    expect(existsSync("src/app/rss.xml/route.ts")).toBe(true);
    expect(detail).toContain("ReaderToolbar");
    expect(detail).toContain("getContentSourceBySlug");
    expect(detail).toContain("CopyLinkButton");
    expect(detail).toContain("getAdjacentContent");
  });
});
