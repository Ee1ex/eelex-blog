import type { Metadata } from "next";
import Link from "next/link";

import { ContentDiscovery } from "../components/content-discovery";
import { KnowledgeFrame } from "../components/knowledge-sidebars";
import { getAllContent } from "../content/repository";
import { defaultDescription, siteName } from "../site/seo";
import { allSkills } from "../site/skills";
import { sucraftInfo } from "../site/sucraft";

export const metadata: Metadata = {
  title: siteName,
  description: defaultDescription,
  alternates: { canonical: "/" },
};

export default function Home() {
  const items = getAllContent();

  return (
    <KnowledgeFrame items={items}>
      <h1 className="sr-only">Eelex 的个人知识库</h1>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <Link
          className="eelex-interactive-card flex flex-col justify-between gap-2 p-4 sm:p-5"
          href="/su-craft"
        >
          <div className="eelex-num flex items-center justify-between text-[11.5px] text-muted">
            <span>PRODUCT · SKETCHUP 插件</span>
            <span>查看功能 →</span>
          </div>
          <h2 className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
            SU-CRAFT：全屋定制效率插件
          </h2>
          <p className="text-[13px] leading-relaxed text-graphite">
            {sucraftInfo.shortCardSummary}
          </p>
        </Link>

        <Link
          className="eelex-interactive-card flex flex-col justify-between gap-2 p-4 sm:p-5"
          href="/skills"
        >
          <div className="eelex-num flex items-center justify-between text-[11.5px] text-muted">
            <span>OPEN SOURCE · ELX-SKILL</span>
            <span>0{allSkills.length} TOOLS</span>
          </div>
          <h2 className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
            Elx-Skill 开源集合 &amp; 兔白字幕
          </h2>
          <p className="text-[13px] leading-relaxed text-graphite">
            点击每张卡片查看完整介绍、效果、仓库链接与一键复制安装命令。
          </p>
        </Link>
      </div>
      <ContentDiscovery items={items} />
    </KnowledgeFrame>
  );
}
