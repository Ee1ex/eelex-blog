import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import type { ContentListItem } from "../content/repository";
import { getSiteStats } from "../content/repository";
import { sidebarWorkflowHighlights } from "../site/models";
import { publicProfile } from "../site/profile";
import { allSkills } from "../site/skills";
import { CopyButton } from "./copy-button";

function countsFor(items: readonly ContentListItem[]) {
  const categories = new Map<string, number>();

  for (const item of items) {
    categories.set(item.category, (categories.get(item.category) ?? 0) + 1);
  }

  return { categories: [...categories] };
}

export function MobileProfileBar() {
  return (
    <section
      aria-label="移动端个人名片"
      className="eelex-panel mb-4 flex items-center justify-between gap-3 p-3.5 lg:hidden"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <Image
          alt={publicProfile.avatar.alt}
          className="h-10 w-10 shrink-0 rounded-full border border-border object-cover"
          height={40}
          src={publicProfile.avatar.src}
          width={40}
        />
        <div className="min-w-0">
          <div className="text-sm font-semibold tracking-[-0.02em] text-ink">
            {publicProfile.name}
          </div>
          <p className="truncate text-xs text-muted">{publicProfile.role}</p>
        </div>
      </div>
      <Link
        className="eelex-dark-button min-h-8 px-3 py-1 text-xs"
        href="/about"
      >
        关于我
      </Link>
    </section>
  );
}

export function ProfileSidebar({
  items,
}: {
  items: readonly ContentListItem[];
}) {
  const counts = countsFor(items);

  return (
    <aside
      aria-label="个人资料与内容导航"
      className="eelex-profile-sidebar grid content-start gap-4"
    >
      <section className="eelex-panel p-5">
        <div className="flex items-center gap-2.5">
          <Image
            alt={publicProfile.avatar.alt}
            className="h-11 w-11 shrink-0 rounded-full border border-border object-cover"
            height={44}
            priority
            src={publicProfile.avatar.src}
            width={44}
          />
          <div className="min-w-0">
            <h2 className="text-base leading-snug font-semibold tracking-[-0.02em] text-ink">
              {publicProfile.name}
            </h2>
            <p className="mt-0.5 text-xs tracking-[-0.01em] whitespace-nowrap text-muted">
              {publicProfile.role}
            </p>
          </div>
        </div>
        <p className="mt-3.5 text-[13px] leading-relaxed text-graphite">
          {publicProfile.introduction}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link className="eelex-dark-button" href="/about">
            关于我
          </Link>
          <CopyButton
            copiedLabel="已复制 ✓"
            label="复制邮箱"
            value={publicProfile.email}
          />
        </div>
      </section>

      <section className="eelex-panel p-5">
        <div className="flex items-center justify-between text-xs font-semibold tracking-[0.06em] text-muted uppercase">
          <h2>内容分类</h2>
          <span className="eelex-num">0{items.length}</span>
        </div>
        <ul className="mt-3 grid gap-1">
          <li>
            <Link
              className="flex items-center justify-between rounded-lg px-2.5 py-2 text-sm text-graphite hover:bg-surface-alt hover:text-ink"
              href="/guides"
            >
              <span>全部内容</span>
              <span className="eelex-num text-xs text-muted">
                {items.length}
              </span>
            </Link>
          </li>
          {counts.categories.map(([category, count]) => (
            <li key={category}>
              <Link
                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-sm text-graphite hover:bg-surface-alt hover:text-ink"
                href={`/archive?category=${encodeURIComponent(category)}`}
              >
                <span>{category}</span>
                <span className="eelex-num text-xs text-muted">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

export function SiteStats() {
  const stats = getSiteStats();

  return (
    <aside
      aria-label="站点统计"
      className="eelex-site-stats grid content-start gap-4"
    >
      <section className="eelex-panel p-5">
        <div className="flex items-center justify-between text-xs font-semibold tracking-[0.06em] text-muted uppercase">
          <h2>站点统计</h2>
          <span className="eelex-num">2026</span>
        </div>
        <dl className="mt-3 divide-y divide-border">
          <div className="flex items-baseline justify-between py-2 text-[13px]">
            <dt className="text-graphite">开源 Elx-Skill</dt>
            <dd className="eelex-num font-medium text-ink">
              {allSkills.length} 款
            </dd>
          </div>
          <div className="flex items-baseline justify-between py-2 text-[13px]">
            <dt className="text-graphite">公开文章</dt>
            <dd className="eelex-num font-medium text-ink">{stats.posts} 篇</dd>
          </div>
          <div className="flex items-baseline justify-between py-2 text-[13px]">
            <dt className="text-graphite">分类 / 标签</dt>
            <dd className="eelex-num font-medium text-ink">
              {stats.categories} / {stats.tags}
            </dd>
          </div>
          <div className="flex items-baseline justify-between pt-2 text-[13px]">
            <dt className="text-graphite">总字数</dt>
            <dd className="eelex-num font-medium text-ink">
              {stats.totalWords.toLocaleString("zh-CN")}
            </dd>
          </div>
        </dl>
      </section>

      <section className="eelex-panel sticky top-[5.75rem] p-5">
        <div className="flex items-center justify-between text-xs font-semibold tracking-[0.06em] text-muted uppercase">
          <h2>主力工作流</h2>
          <Link className="font-normal hover:text-ink" href="/models">
            全部 →
          </Link>
        </div>
        <div className="mt-3 divide-y divide-border">
          {sidebarWorkflowHighlights.map((item) => (
            <div className="py-2 first:pt-0 last:pb-0" key={item.scene}>
              <div className="text-[11.5px] text-muted">{item.scene}</div>
              <div className="mt-0.5 text-[13px] font-medium text-ink">
                {item.stack}
              </div>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}

export function KnowledgeFrame({
  items,
  children,
  className = "eelex-home-shell",
}: {
  items: readonly ContentListItem[];
  children: ReactNode;
  className?: string;
}) {
  return (
    <main
      className={`${className} mx-auto max-w-[var(--eelex-width-wide)] px-[var(--eelex-space-page-inline)] py-5`}
      id="main-content"
      tabIndex={-1}
    >
      <div className="eelex-knowledge-layout grid gap-5 lg:grid-cols-[16.5rem_minmax(0,1fr)_14.25rem] lg:items-start">
        <ProfileSidebar items={items} />
        <section className="min-w-0" id="content">
          <MobileProfileBar />
          {children}
        </section>
        <SiteStats />
      </div>
    </main>
  );
}
