import type { Metadata } from "next";

import { KnowledgeFrame } from "../../components/knowledge-sidebars";
import { getAllContent } from "../../content/repository";
import { modelRecommendations } from "../../site/models";
import { createPageTitle } from "../../site/seo";

export const metadata: Metadata = {
  title: createPageTitle("模型推荐"),
  description: "按真实高频工作流场景整理的 AI 主力模型分工与协作心得。",
  alternates: { canonical: "/models" },
};

export default function ModelsPage() {
  const items = getAllContent();

  return (
    <KnowledgeFrame className="eelex-channel-shell" items={items}>
      <section className="eelex-panel p-6 sm:p-7">
        <p className="eelex-num text-xs text-muted">
          AI WORKFLOW · 模型选型与搭配笔记
        </p>
        <h1 className="mt-2 text-2xl leading-tight font-bold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
          模型推荐 · 按真实场景分工
        </h1>
        <p className="mt-2.5 max-w-2xl text-[14.5px] leading-7 text-graphite">
          结合日常需求规划、代码实现、界面与动效评审、资料整理与字幕制作 4
          类高频场景记录主力模型与协作心得。
        </p>
      </section>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {modelRecommendations.map((model) => (
          <article className="eelex-panel p-5 sm:p-6" key={model.idx}>
            <div className="flex items-center justify-between text-xs font-semibold tracking-[0.06em] text-muted uppercase">
              <h2>{model.scene}</h2>
              <span className="eelex-num">{model.idx}</span>
            </div>
            <p className="mt-3 text-base font-semibold text-ink">
              {model.recommended}
            </p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-graphite">
              {model.note}
            </p>
          </article>
        ))}
      </div>
    </KnowledgeFrame>
  );
}
