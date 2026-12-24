import Image from "next/image";
import Link from "next/link";

import type { ContentListItem } from "../content/repository";

export type ContentCardLayout = "list" | "grid";

type CoverLabel = {
  title: string;
  subtitle: string;
  tone: "ice" | "paper";
};

const guideCoverLabels: Record<string, CoverLabel> = {
  "elx-level-project-workflow": {
    title: "ELX Level",
    subtitle: "四级项目工作流",
    tone: "ice",
  },
  "elx-cncolor": {
    title: "国风传统色",
    subtitle: "111 色卡 · 配色",
    tone: "paper",
  },
};

function CoverTitleOverlay({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  const label = guideCoverLabels[slug];
  if (!label) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className={`eelex-guide-cover-scrim eelex-guide-scrim-${label.tone}`}
      />
      <div
        aria-hidden="true"
        className={`eelex-guide-cover-label ${compact ? "eelex-guide-cover-compact" : ""}`}
      >
        <div className="eelex-guide-cover-title">{label.title}</div>
        <div className="eelex-guide-cover-sub">{label.subtitle}</div>
      </div>
    </>
  );
}

export function ContentCard({
  item,
  layout = "list",
}: {
  item: ContentListItem;
  layout?: ContentCardLayout;
}) {
  const cover = item.cover ?? {
    src: "/content/reading-flow.svg",
    alt: `${item.title} 的默认抽象封面`,
  };

  if (layout === "grid") {
    return (
      <article className="eelex-content-row group flex flex-col overflow-hidden">
        <Link
          className="eelex-cover relative block aspect-[16/10] overflow-hidden bg-surface-alt"
          href={`/content/${item.slug}`}
          tabIndex={-1}
        >
          <Image
            alt={cover.alt}
            className="object-cover object-right transition-transform duration-300"
            fill
            sizes="(max-width: 640px) 100vw, 420px"
            src={cover.src}
          />
          <CoverTitleOverlay slug={item.slug} />
        </Link>
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-muted">
              <span className="eelex-soft-badge">{item.category}</span>
              <time className="eelex-num" dateTime={item.publishedAt}>
                {item.publishedAt}
              </time>
              <span>{item.readingMinutes} 分钟</span>
            </div>
            <h3 className="mt-2.5 text-base leading-snug font-semibold tracking-[-0.02em] text-ink">
              <Link
                className="hover:text-graphite"
                href={`/content/${item.slug}`}
              >
                {item.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted">
              {item.excerpt}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">
            <span className="truncate">
              {item.tags
                .slice(0, 2)
                .map((tag) => `#${tag}`)
                .join(" ")}
            </span>
            <Link
              className="shrink-0 font-medium text-ink transition-transform duration-200 group-hover:translate-x-0.5"
              href={`/content/${item.slug}`}
            >
              阅读全文 →
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="eelex-content-row group p-3.5 sm:grid sm:grid-cols-[12.75rem_minmax(0,1fr)] sm:gap-5 sm:p-4">
      <Link
        className="eelex-cover relative block aspect-[16/10] self-center overflow-hidden rounded-[var(--eelex-radius-nested)] bg-surface-alt"
        href={`/content/${item.slug}`}
        tabIndex={-1}
      >
        <Image
          alt={cover.alt}
          className="object-cover object-right transition-transform duration-300"
          fill
          sizes="(max-width: 640px) 100vw, 204px"
          src={cover.src}
        />
        <CoverTitleOverlay compact slug={item.slug} />
      </Link>
      <div className="flex min-w-0 flex-col justify-between pt-3.5 sm:pt-0.5">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted">
            <span className="eelex-soft-badge">{item.category}</span>
            <time className="eelex-num" dateTime={item.publishedAt}>
              {item.publishedAt}
            </time>
            <span className="eelex-num">{item.wordCount} 字</span>
            <span>{item.readingMinutes} 分钟</span>
          </div>
          <h3 className="mt-2.5 text-xl leading-[1.46] font-semibold tracking-[-0.025em] text-ink">
            <Link
              className="hover:text-graphite"
              href={`/content/${item.slug}`}
            >
              {item.title}
            </Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
            {item.excerpt}
          </p>
        </div>
        <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="标签">
          {item.tags.map((tag) => (
            <li className="eelex-outline-badge" key={tag}>
              #{tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
