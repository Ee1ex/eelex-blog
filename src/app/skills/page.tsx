import type { Metadata } from "next";
import Link from "next/link";

import { CopyButton } from "../../components/copy-button";
import { KnowledgeFrame } from "../../components/knowledge-sidebars";
import { SkillPoster } from "../../components/skill-poster";
import { getAllContent } from "../../content/repository";
import { createPageTitle } from "../../site/seo";
import { allSkills, skillGroups } from "../../site/skills";

export const metadata: Metadata = {
  title: createPageTitle("Elx-Skill"),
  description:
    "Eelex 在真实项目中打磨并开源的 AI Agent Skill 与效率工具集合，点击卡片查看完整介绍、效果与安装方式。",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  const items = getAllContent();

  return (
    <KnowledgeFrame className="eelex-channel-shell" items={items}>
      <section className="eelex-panel p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eelex-num text-xs text-muted">
              OPEN SOURCE · AGENT SKILLS
            </p>
            <h1 className="mt-2 text-2xl leading-tight font-bold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
              Elx-Skill
            </h1>
            <p className="mt-2.5 max-w-2xl text-[14.5px] leading-7 text-graphite">
              Eelex 在真实项目里打磨并开源的 AI Agent Skill
              与效率工具集合，按使用场景分组整理；点击任意卡片进入独立小博客页查看完整介绍、效果与安装方式。
            </p>
          </div>
          <span className="eelex-num rounded-full border border-border bg-surface-alt px-3 py-1 text-xs font-medium text-graphite">
            共 {allSkills.length} 款
          </span>
        </div>
      </section>

      <div className="mt-6 space-y-6">
        {skillGroups.map((group) => (
          <section key={group.num}>
            <div className="mb-3 flex items-baseline gap-2.5 px-0.5">
              <span className="eelex-num text-xs font-semibold text-muted">
                {group.num}
              </span>
              <h2 className="text-[15.5px] font-semibold tracking-[-0.015em] text-ink">
                {group.title}
              </h2>
              <span className="eelex-num text-xs text-muted">
                {group.items.length}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {group.items.map((skill) => (
                <article
                  className="eelex-skill-card eelex-interactive-card group flex flex-col overflow-hidden"
                  key={skill.slug}
                >
                  <Link
                    className="block border-b border-border"
                    href={`/skills/${skill.slug}`}
                    tabIndex={-1}
                  >
                    <SkillPoster skill={skill} />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="eelex-num text-base font-semibold text-ink">
                          <Link
                            className="hover:text-graphite"
                            href={`/skills/${skill.slug}`}
                          >
                            {skill.name}
                          </Link>
                        </h3>
                        <span className="rounded-md border border-border bg-surface-alt px-2 py-0.5 text-[11.5px] text-graphite">
                          {skill.badge}
                        </span>
                        <span className="eelex-num text-[11px] text-muted">
                          {skill.version}
                        </span>
                      </div>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-graphite">
                        {skill.tagline}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
                      <Link
                        className="text-[13px] font-medium text-graphite transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                        href={`/skills/${skill.slug}`}
                      >
                        查看介绍 →
                      </Link>
                      <CopyButton
                        className="eelex-outline-button min-h-8 px-3 py-1 text-xs"
                        copiedLabel="已复制 ✓"
                        label="复制安装命令"
                        stopPropagation
                        value={skill.installCmd}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </KnowledgeFrame>
  );
}
