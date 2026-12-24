import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ReaderToolbar } from "../../../components/article-reader-shell";
import { BackToTop } from "../../../components/back-to-top";
import { CopyButton } from "../../../components/copy-button";
import {
  SkillPoster,
  SkillWorkflowDemo,
} from "../../../components/skill-poster";
import { SkillPromptBox } from "../../../components/skill-prompt-box";
import { TableOfContents } from "../../../components/table-of-contents";
import { createPageTitle } from "../../../site/seo";
import { getSkillDocBySlug } from "../../../site/skill-docs";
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

  const doc = getSkillDocBySlug(slug);
  const { default: SkillContent } = await import(
    `../../../../content/skills/${slug}.mdx`
  );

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
    doc.source.trim(),
  ].join("\n");

  return (
    <main className="eelex-article-shell" id="main-content" tabIndex={-1}>
      <ReaderToolbar
        backHref="/skills"
        backLabel="← 返回 Elx-Skill"
        crumbLabel={skill.name}
        markdownSource={markdownDoc}
      />

      <article className="eelex-panel eelex-prose mt-3.5 p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="eelex-num m-0 text-xs text-muted">
            {skill.groupNum} {skill.groupTitle}
          </p>
          <div className="eelex-num flex items-center gap-2.5 text-xs text-muted">
            <span>{doc.wordCount} 字</span>
            <span>·</span>
            <span>约 {doc.readingMinutes} 分钟</span>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2.5">
          <h1 className="eelex-num m-0 text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
            {skill.name}
          </h1>
          <span className="rounded-md border border-border bg-surface-alt px-2.5 py-0.5 text-xs font-medium text-graphite">
            {skill.badge}
          </span>
          <span className="eelex-num rounded-md border border-border bg-paper px-2 py-0.5 text-xs text-muted">
            {skill.version}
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
          {skill.upstreamRepo ? (
            <a
              className="eelex-outline-button"
              href={skill.upstreamRepo}
              rel="noreferrer"
              target="_blank"
            >
              官方主仓库 ↗
            </a>
          ) : null}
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

        <div className="mt-5 overflow-hidden rounded-2xl border border-border">
          <SkillPoster large skill={skill} />
        </div>

        <p className="mt-5">{skill.intro}</p>

        <section className="mt-6 rounded-2xl border border-border bg-surface-alt/70 p-4 sm:p-5">
          <div className="eelex-num text-xs font-semibold tracking-[0.04em] text-muted">
            QUICK SUMMARY · 核心能力与使用效果
          </div>
          <ul className="mt-2.5 mb-0 space-y-1.5 text-sm">
            {skill.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <div className="eelex-num mb-2 text-xs font-semibold tracking-[0.04em] text-muted">
            QUICK START · 快速上手示例
          </div>
          <SkillPromptBox content={skill.quickPrompt} />
        </section>

        <SkillWorkflowDemo skill={skill} />

        <div className="mt-6 border-t border-border pt-2">
          <SkillContent />
        </div>

        <div className="mt-8 rounded-r-xl border-l-[3px] border-ink bg-surface-alt px-4 py-3 text-sm text-graphite">
          <strong className="text-ink">兼容宿主与环境：</strong>
          {skill.compat}
        </div>
      </article>

      <TableOfContents items={doc.tableOfContents} />
      <BackToTop />
    </main>
  );
}
