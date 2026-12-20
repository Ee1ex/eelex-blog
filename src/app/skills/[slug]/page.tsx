import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CopyButton } from "../../../components/copy-button";
import { KnowledgeFrame } from "../../../components/knowledge-sidebars";
import { ReaderToolbar } from "../../../components/article-reader-shell";
import { SkillPoster } from "../../../components/skill-poster";
import { SkillPromptBox } from "../../../components/skill-prompt-box";
import { getAllContent } from "../../../content/repository";
import { createPageTitle } from "../../../site/seo";
import { getSkillBySlug, getStaticSkillParams } from "../../../site/skills";

export const dynamicParams = false;

export function generateStaticParams() {
  return getStaticSkillParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);
  if (!skill) notFound();

  return {
    title: createPageTitle(`${skill.name} · Elx-Skill`),
    description: skill.tagline,
    alternates: { canonical: `/skills/${skill.slug}` },
  };
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);
  if (!skill) notFound();

  const items = getAllContent();
  const markdownDoc = [
    `# ${skill.name}`,
    "",
    skill.tagline,
    "",
    "## 安装命令",
    "```bash",
    skill.installCmd,
    "```",
    "",
    skill.intro,
    "",
    "## 核心能力",
    ...skill.highlights.map((h) => `- ${h}`),
  ].join("\n");

  return (
    <KnowledgeFrame className="eelex-channel-shell" items={items}>
      <ReaderToolbar
        backHref="/skills"
        backLabel="← 返回 Elx-Skill"
        crumbLabel={skill.name}
        markdownSource={markdownDoc}
      />

      <article className="eelex-panel eelex-prose mt-3.5 p-6 sm:p-9">
        <p className="eelex-num m-0 text-xs text-muted">
          {skill.groupNum} {skill.groupTitle}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2.5">
          <h1 className="eelex-num m-0 text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
            {skill.name}
          </h1>
          <span className="rounded-md border border-border bg-surface-alt px-2.5 py-0.5 text-xs font-medium text-graphite">
            {skill.badge}
          </span>
        </div>

        <p className="mt-2.5 text-[15px] leading-relaxed text-graphite">
          {skill.tagline}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <CopyButton
            className="eelex-dark-button"
            copiedLabel="已复制安装命令 ✓"
            label="复制安装命令"
            value={skill.installCmd}
          />
          <a
            className="eelex-outline-button"
            href={skill.repo}
            rel="noreferrer"
            target="_blank"
          >
            GitHub 仓库 ↗
          </a>
          {skill.relatedPost ? (
            <Link
              className="eelex-outline-button"
              href={`/content/${skill.relatedPost}`}
            >
              阅读实战长文 →
            </Link>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-alt px-3.5 py-2.5">
          <code className="eelex-num overflow-x-auto text-[13px] whitespace-nowrap text-ink">
            $ {skill.installCmd}
          </code>
          <CopyButton
            className="text-xs text-muted hover:text-ink"
            copiedLabel="已复制 ✓"
            label="点击复制"
            value={skill.installCmd}
          />
        </div>

        <p className="mt-5">{skill.intro}</p>

        <div className="mt-5 overflow-hidden rounded-2xl border border-border">
          <SkillPoster large skill={skill} />
        </div>

        <h2 className="flex items-center gap-2.5">
          <span className="eelex-num rounded-md border border-border bg-surface-alt px-2 py-0.5 text-xs font-medium text-graphite">
            § 01
          </span>
          <span>核心能力与使用效果</span>
        </h2>
        <ul>
          {skill.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <h2 className="flex items-center gap-2.5">
          <span className="eelex-num rounded-md border border-border bg-surface-alt px-2 py-0.5 text-xs font-medium text-graphite">
            § 02
          </span>
          <span>快速上手示例</span>
        </h2>
        <SkillPromptBox content={skill.quickPrompt} />

        <h2 className="flex items-center gap-2.5">
          <span className="eelex-num rounded-md border border-border bg-surface-alt px-2 py-0.5 text-xs font-medium text-graphite">
            § 03
          </span>
          <span>兼容宿主与边界说明</span>
        </h2>
        <div className="mt-3 rounded-r-xl border-l-[3px] border-ink bg-surface-alt px-4 py-3 text-sm text-graphite">
          {skill.compat}
        </div>
      </article>
    </KnowledgeFrame>
  );
}
