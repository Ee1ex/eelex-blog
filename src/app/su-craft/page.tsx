import type { Metadata } from "next";

import { CopyButton } from "../../components/copy-button";
import { KnowledgeFrame } from "../../components/knowledge-sidebars";
import { getAllContent } from "../../content/repository";
import { createPageTitle } from "../../site/seo";
import { sucraftInfo } from "../../site/sucraft";

export const metadata: Metadata = {
  title: createPageTitle("SU-CRAFT"),
  description: sucraftInfo.summary,
  alternates: { canonical: "/su-craft" },
};

export default function SuCraftPage() {
  const items = getAllContent();

  return (
    <KnowledgeFrame className="eelex-channel-shell" items={items}>
      <section className="eelex-panel p-6 sm:p-7">
        <p className="eelex-num text-xs text-muted">{sucraftInfo.kicker}</p>
        <h1 className="mt-2 text-2xl leading-tight font-bold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
          {sucraftInfo.title}
        </h1>
        <p className="mt-3 max-w-2xl text-[14.5px] leading-7 text-graphite">
          {sucraftInfo.summary}
        </p>
      </section>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {sucraftInfo.featureGroups.map((group) => (
          <section className="eelex-panel p-5 sm:p-6" key={group.num}>
            <div className="flex items-center justify-between text-xs font-semibold tracking-[0.06em] text-muted uppercase">
              <h2>{group.title}</h2>
              <span className="eelex-num">{group.num}</span>
            </div>
            <ul className="mt-3 list-disc space-y-2.5 pl-4 text-[13.5px] leading-relaxed text-graphite">
              {group.bullets.map((bullet) => (
                <li key={bullet.lead}>
                  <strong className="font-semibold text-ink">
                    {bullet.lead}
                  </strong>
                  ：{bullet.body}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="eelex-panel mt-4 flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <p className="eelex-num text-xs font-semibold tracking-[0.06em] text-muted uppercase">
            获取与购买方式 · CONTACT
          </p>
          <h2 className="mt-1.5 text-lg font-semibold text-ink">
            {sucraftInfo.purchase.title}
          </h2>
          <p className="mt-1 text-[13.5px] text-graphite">
            {sucraftInfo.purchase.description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="eelex-num inline-flex items-center rounded-xl border border-border bg-surface-alt px-3.5 py-2 text-sm font-semibold text-ink">
            微信：{sucraftInfo.purchase.wechatId}
          </span>
          <CopyButton
            className="eelex-dark-button"
            copiedLabel="已复制微信号 ✓"
            label="复制微信号"
            value={sucraftInfo.purchase.wechatId}
          />
        </div>
      </section>
    </KnowledgeFrame>
  );
}
