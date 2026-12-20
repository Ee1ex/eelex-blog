import Image from "next/image";
import type { Metadata } from "next";

import {
  AboutSocialGrid,
  OpenSurveyTriggerButton,
} from "../../components/about-social-grid";
import { KnowledgeFrame } from "../../components/knowledge-sidebars";
import { getAllContent } from "../../content/repository";
import { publicProfile } from "../../site/profile";
import { createPageTitle } from "../../site/seo";

export const metadata: Metadata = {
  title: createPageTitle("关于我"),
  description:
    "认识 Eelex：B 站、小红书、抖音、GitHub、邮箱与合作产品咨询方式。",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const items = getAllContent();

  return (
    <KnowledgeFrame className="eelex-channel-shell" items={items}>
      <section className="eelex-page-intro-card eelex-panel p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-4">
          <Image
            alt={publicProfile.avatar.alt}
            className="h-16 w-16 shrink-0 rounded-full border border-border object-cover"
            height={64}
            src={publicProfile.avatar.src}
            width={64}
          />
          <div className="min-w-0 flex-1">
            <p className="eelex-num text-xs text-muted">
              ABOUT ME · 关于 EELEX
            </p>
            <h1 className="eelex-page-heading mt-1 text-2xl leading-tight font-semibold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
              关于我 · {publicProfile.aboutHeadline}
            </h1>
            <p className="eelex-page-intro mt-2 max-w-2xl text-[14.5px] leading-7 text-graphite">
              {publicProfile.aboutIntro}
            </p>
          </div>
        </div>
      </section>

      <section className="eelex-panel mt-4 p-5 sm:p-6">
        <div className="flex items-center justify-between text-xs font-semibold tracking-[0.06em] text-muted uppercase">
          <h2>我的个人主页与联系方式</h2>
          <span className="eelex-num">
            0{publicProfile.socialLinks.length} LINKS
          </span>
        </div>
        <AboutSocialGrid />
      </section>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <section className="eelex-panel p-5 sm:p-6">
          <div className="flex items-center justify-between text-xs font-semibold tracking-[0.06em] text-muted uppercase">
            <h2>当前学习方向与在做的事</h2>
            <span className="eelex-num">NOW</span>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-4 text-[13.5px] leading-relaxed text-graphite">
            {publicProfile.learningFocus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="eelex-panel p-5 sm:p-6">
          <div className="flex items-center justify-between text-xs font-semibold tracking-[0.06em] text-muted uppercase">
            <h2>内容交流与小采访</h2>
            <span className="eelex-num">HELLO</span>
          </div>
          <p className="mt-3 text-[13.5px] leading-7 text-graphite">
            如果你对某篇指南、开源 Elx-Skill 或 SU-CRAFT
            插件感兴趣，欢迎直接发邮件、加微信（合作与产品咨询），或者打开小采访告诉我你是从哪个平台来的。
          </p>
          <OpenSurveyTriggerButton />
        </section>
      </div>
    </KnowledgeFrame>
  );
}
