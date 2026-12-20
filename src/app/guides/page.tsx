import type { Metadata } from "next";

import { ContentDiscovery } from "../../components/content-discovery";
import { KnowledgeFrame } from "../../components/knowledge-sidebars";
import { getAllContent } from "../../content/repository";
import { createPageTitle } from "../../site/seo";

export const metadata: Metadata = {
  title: createPageTitle("实战指南"),
  description:
    "按篇浏览 Eelex 的全部实战指南、工具分享与学习笔记，支持两列卡片与单列长条切换。",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  const items = getAllContent();

  return (
    <KnowledgeFrame className="eelex-channel-shell" items={items}>
      <section className="eelex-panel mb-4 p-6 sm:p-7">
        <p className="eelex-num text-xs text-muted">
          GUIDES &amp; ARTICLES · 一级文章目录
        </p>
        <h1 className="mt-2 text-2xl leading-tight font-bold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
          实战指南 · 按篇阅读
        </h1>
        <p className="mt-2.5 max-w-2xl text-[14.5px] leading-7 text-graphite">
          支持在「两列卡片」与「单列长条」之间自由切换排版；点击任意文章进入二级独立阅读页。
        </p>
      </section>
      <ContentDiscovery defaultLayout="grid" items={items} />
    </KnowledgeFrame>
  );
}
