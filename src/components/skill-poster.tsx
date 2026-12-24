import Image from "next/image";

import type { SkillItem } from "../site/skills";

type EditorialCoverConfig = {
  imageSrc: string;
  imageAlt: string;
  kicker: string;
  headline: string;
  subline: string;
  chips: readonly [string, string];
  themeClass: string;
  brandIcon?: {
    src: string;
    alt: string;
    label: string;
  };
};

const editorialCovers: Partial<
  Record<SkillItem["visualKind"], EditorialCoverConfig>
> = {
  "elx-level": {
    imageSrc: "/content/elx-level-light.png",
    imageAlt: "ELX Level 浅色通透四级建筑工作流插画",
    kicker: "AI WORKFLOW · v3.2",
    headline: "ELX Level",
    subline: "按责任选档的四级开发流",
    chips: ["L1–L4 分级", "双层记忆"],
    themeClass: "eelex-cover-theme-level",
  },
  "elx-magic-study": {
    imageSrc: "/content/elx-magic-study-kyoani.png",
    imageAlt: "魔法书屋日系清透动画风格树屋图书馆插画",
    kicker: "FEISHU WIKI · v1.0.2",
    headline: "魔法书屋",
    subline: "你的飞书智能知识库",
    chips: ["出处溯源", "知识图谱"],
    themeClass: "eelex-cover-theme-study",
    brandIcon: {
      src: "/content/feishu-icon.svg",
      alt: "飞书官方图标",
      label: "飞书",
    },
  },
  "elx-skillpick": {
    imageSrc: "/content/elx-skillpick-light.png",
    imageAlt: "ELX SkillPick 浅色清透光棱镜与精选技能盒插画",
    kicker: "SKILL CURATION · v0.1.1",
    headline: "SkillPick",
    subline: "按需组合你的 AI 技能库",
    chips: ["飞书收藏", "实读核验"],
    themeClass: "eelex-cover-theme-pick",
  },
  "elx-ezvideoedit": {
    imageSrc: "/content/elx-ezvideoedit-cover.jpg",
    imageAlt: "ELX EzVideoEdit 浅色创意剪辑时间轴与三比例封面插画",
    kicker: "VIDEO WORKBENCH · MCP",
    headline: "EzVideoEdit",
    subline: "原片一键字幕剪辑打包",
    chips: ["停顿剪切", "三比例封面"],
    themeClass: "eelex-cover-theme-video",
  },
};

function CnColorCover({ large }: { large: boolean }) {
  const swatches = [
    { name: "胭脂", hex: "#9D2932", light: false },
    { name: "竹青", hex: "#789262", light: false },
    { name: "黛", hex: "#484163", light: false },
    { name: "靛青", hex: "#177CB0", light: false },
    { name: "牙色", hex: "#EFDEB0", light: true },
    { name: "月白", hex: "#D7ECF1", light: true },
  ];

  return (
    <div
      className={`eelex-cover-cncolor ${large ? "eelex-cover-large" : ""}`}
      aria-hidden="true"
    >
      <div className="eelex-cncolor-head">
        <div>
          <div className="eelex-cncolor-kicker">TRADITIONAL PALETTE · 111</div>
          <div className="eelex-cncolor-title">国风传统色卡</div>
        </div>
        <span className="eelex-cncolor-seal">HEX↔RGB ✓</span>
      </div>

      <div className="eelex-cncolor-fan">
        {swatches.map((swatch, index) => (
          <div
            className="eelex-cncolor-strip"
            key={swatch.name}
            style={{
              backgroundColor: swatch.hex,
              color: swatch.light ? "#1d2733" : "#f8fafc",
              animationDelay: `${index * 0.22}s`,
            }}
          >
            <span className="eelex-cncolor-name">{swatch.name}</span>
            <span className="eelex-cncolor-hex">{swatch.hex}</span>
          </div>
        ))}
      </div>

      <div className="eelex-cncolor-foot">
        <span>11 色系结构化校验</span>
        <span>·</span>
        <span>五角色国风配色</span>
      </div>
    </div>
  );
}

function TwoByteAsrCover({ large }: { large: boolean }) {
  return (
    <div
      className={`eelex-cover-2byteasr ${large ? "eelex-cover-large" : ""}`}
      aria-hidden="true"
    >
      <div className="eelex-asr-cover-bg" />
      <div className="eelex-asr-cover-preview">
        <Image
          alt=""
          className="object-cover"
          fill
          sizes={large ? "420px" : "220px"}
          src="/content/2byteasr-workbench.png"
        />
      </div>

      <div className="eelex-asr-cover-content">
        <div className="eelex-asr-cover-text">
          <span className="eelex-hero-kicker">OPEN SOURCE · 2BYTEASR</span>
          <div className="eelex-hero-title">兔白字幕</div>
          <div className="eelex-hero-sub">游戏实况本地字幕工作台</div>
          <div className="eelex-hero-chips">
            <span>说话人分轨</span>
            <span>三模型对照</span>
          </div>
        </div>

        <div className="eelex-asr-mascot-wrap">
          <div className="eelex-asr-mascot-ring">
            <Image
              alt="兔白字幕官方角色图标"
              className="h-full w-full rounded-2xl object-cover"
              height={96}
              src="/content/2byteasr-icon.png"
              width={96}
            />
          </div>
          <div className="eelex-asr-eq">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

/** High-impact personalized cover for /skills cards and detail hero banner */
export function SkillPoster({
  skill,
  large = false,
}: {
  skill: SkillItem;
  large?: boolean;
}) {
  if (skill.visualKind === "elx-cncolor") {
    return (
      <div
        className={`eelex-poster-stage eelex-poster-cover ${large ? "eelex-poster-stage-large" : ""}`}
        role="img"
        aria-label={`${skill.name} 封面：${skill.tagline}`}
      >
        <CnColorCover large={large} />
      </div>
    );
  }

  if (skill.visualKind === "2byteasr") {
    return (
      <div
        className={`eelex-poster-stage eelex-poster-cover ${large ? "eelex-poster-stage-large" : ""}`}
        role="img"
        aria-label={`${skill.name} 封面：${skill.tagline}`}
      >
        <TwoByteAsrCover large={large} />
      </div>
    );
  }

  const config = editorialCovers[skill.visualKind];
  if (!config) return null;

  return (
    <div
      className={`eelex-poster-stage eelex-poster-cover ${config.themeClass} ${large ? "eelex-poster-stage-large" : ""}`}
      role="img"
      aria-label={`${skill.name} 封面：${skill.tagline}`}
    >
      <Image
        alt={config.imageAlt}
        className="eelex-editorial-cover-img object-cover object-right"
        fill
        sizes={
          large
            ? "(max-width: 768px) 100vw, 820px"
            : "(max-width: 640px) 100vw, 440px"
        }
        src={config.imageSrc}
      />
      <div className="eelex-editorial-scrim" aria-hidden="true" />
      <div className="eelex-editorial-overlay" aria-hidden="true">
        {config.brandIcon ? (
          <div className="eelex-hero-brand-pill">
            <Image
              alt={config.brandIcon.alt}
              className="h-4 w-4 rounded-[4px]"
              height={16}
              src={config.brandIcon.src}
              width={16}
            />
            <span>{config.brandIcon.label}</span>
          </div>
        ) : (
          <span className="eelex-hero-kicker">{config.kicker}</span>
        )}
        <div className="eelex-hero-title">{config.headline}</div>
        <div className="eelex-hero-sub">{config.subline}</div>
        <div className="eelex-hero-chips">
          {config.chips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- In-Article Animated Mechanism Diagrams ---------- */

function LevelStage() {
  return (
    <div className="eelex-stage eelex-stage-level" aria-hidden="true">
      <div className="eelex-stage-header">
        <span className="eelex-stage-kicker">WORKFLOW · L1–L4</span>
        <span className="eelex-stage-pill eelex-pill-auto">
          <i className="eelex-dot-live" />
          AUTO / GATE
        </span>
      </div>

      <div className="eelex-level-ladder">
        <div className="eelex-level-step eelex-level-s1">
          <span className="eelex-level-tag">L1</span>
          <span className="eelex-level-label">快速静态</span>
          <span className="eelex-level-bar" />
        </div>
        <div className="eelex-level-step eelex-level-s2">
          <span className="eelex-level-tag">L2</span>
          <span className="eelex-level-label">持续运营</span>
          <span className="eelex-level-bar" />
        </div>
        <div className="eelex-level-step eelex-level-s3">
          <span className="eelex-level-tag">L3</span>
          <span className="eelex-level-label">已有团队</span>
          <span className="eelex-level-bar" />
        </div>
        <div className="eelex-level-step eelex-level-s4">
          <span className="eelex-level-tag">L4</span>
          <span className="eelex-level-label">复杂编排</span>
          <span className="eelex-level-bar" />
        </div>
      </div>

      <div className="eelex-stage-footer">
        <span className="eelex-stage-chip">稳定认知层</span>
        <span className="eelex-stage-chip">演进记录层</span>
        <span className="eelex-stage-chip eelex-chip-accent">GitHub Gate</span>
      </div>
    </div>
  );
}

function MagicStudyStage() {
  return (
    <div className="eelex-stage eelex-stage-study" aria-hidden="true">
      <div className="eelex-stage-header">
        <span className="eelex-stage-kicker">FEISHU WIKI · MAGIC STUDY</span>
        <span className="eelex-stage-pill">v1.0.2</span>
      </div>

      <div className="eelex-study-grid">
        <div className="eelex-study-shelves">
          <div className="eelex-shelf-row eelex-shelf-1">
            <span className="eelex-shelf-dot" />
            <span>书屋管理</span>
            <span className="eelex-shelf-meta">偏好 · 巡检</span>
          </div>
          <div className="eelex-shelf-row eelex-shelf-2">
            <span className="eelex-shelf-dot" />
            <span>链接资料</span>
            <span className="eelex-shelf-meta">出处 · 调研</span>
          </div>
          <div className="eelex-shelf-row eelex-shelf-3">
            <span className="eelex-shelf-dot" />
            <span>个人记录</span>
            <span className="eelex-shelf-meta">清单 · 原话</span>
          </div>
        </div>

        <div className="eelex-study-graph">
          <span className="eelex-g-edge eelex-g-edge-1" />
          <span className="eelex-g-edge eelex-g-edge-2" />
          <span className="eelex-g-edge eelex-g-edge-3" />
          <span className="eelex-g-node eelex-g-n1">出处</span>
          <span className="eelex-g-node eelex-g-n2">主题</span>
          <span className="eelex-g-node eelex-g-n3">调研</span>
          <span className="eelex-g-node eelex-g-n4">图谱</span>
        </div>
      </div>

      <div className="eelex-stage-footer">
        <span className="eelex-stage-chip">双源推荐</span>
        <span className="eelex-stage-chip">知识图谱</span>
        <span className="eelex-stage-chip eelex-chip-accent">定时草稿</span>
      </div>
    </div>
  );
}

function SkillPickStage() {
  return (
    <div className="eelex-stage eelex-stage-pick" aria-hidden="true">
      <div className="eelex-stage-header">
        <span className="eelex-stage-kicker">DISCOVERY · CURATION</span>
        <span className="eelex-stage-pill">按需组合</span>
      </div>

      <div className="eelex-pick-flow">
        <div className="eelex-pick-col">
          <div className="eelex-pick-src eelex-pick-src-1">飞书收藏</div>
          <div className="eelex-pick-src eelex-pick-src-2">find-skills</div>
        </div>

        <div className="eelex-pick-scanner">
          <span className="eelex-pick-scanline" />
          <span className="eelex-pick-scan-title">SKILL.md</span>
          <span className="eelex-pick-scan-sub">实读核验</span>
        </div>

        <div className="eelex-pick-col eelex-pick-out">
          <div className="eelex-pick-ok eelex-pick-ok-1">✓ 视觉排版</div>
          <div className="eelex-pick-ok eelex-pick-ok-2">✓ 滚动动效</div>
          <div className="eelex-pick-ok eelex-pick-ok-3">✓ README</div>
        </div>
      </div>

      <div className="eelex-stage-footer">
        <span className="eelex-stage-chip">在线读收藏</span>
        <span className="eelex-stage-chip">对比去重</span>
        <span className="eelex-stage-chip eelex-chip-accent">确认再装</span>
      </div>
    </div>
  );
}

function EzVideoEditStage() {
  return (
    <div className="eelex-stage eelex-stage-video" aria-hidden="true">
      <div className="eelex-stage-header">
        <span className="eelex-stage-kicker">LOCAL WORKBENCH · MCP</span>
        <span className="eelex-stage-pill">单目录交付</span>
      </div>

      <div className="eelex-video-timeline">
        <div className="eelex-video-playhead" />
        <div className="eelex-video-track">
          <span className="eelex-clip-seg eelex-clip-main">原片语音 01</span>
          <span className="eelex-clip-seg eelex-clip-pause">停顿剪切</span>
          <span className="eelex-clip-seg eelex-clip-main">原片语音 02</span>
        </div>
        <div className="eelex-video-subtrack">
          <span>MOSS 转写</span>
          <span>FireRed 对齐</span>
          <span>Qwen3 复核</span>
        </div>
      </div>

      <div className="eelex-video-ratios">
        <span className="eelex-ratio-box eelex-r-169">16:9</span>
        <span className="eelex-ratio-box eelex-r-43">4:3</span>
        <span className="eelex-ratio-box eelex-r-34">3:4</span>
        <span className="eelex-ratio-pack">成片 + SRT + 文案</span>
      </div>
    </div>
  );
}

function TwoByteAsrStage() {
  return (
    <div className="eelex-stage eelex-stage-asr" aria-hidden="true">
      <div className="eelex-stage-header">
        <span className="eelex-stage-kicker">2BYTEASR · 兔白字幕</span>
        <span className="eelex-stage-pill eelex-pill-auto">三模型对照</span>
      </div>

      <div className="eelex-asr-tracks">
        <div className="eelex-asr-razor" />
        <div className="eelex-asr-row">
          <span className="eelex-asr-speaker eelex-spk-a">主播</span>
          <div className="eelex-asr-blocks">
            <span className="eelex-asr-blk eelex-blk-a">从侧面</span>
            <span className="eelex-asr-blk eelex-blk-a eelex-blk-diff">
              先切入
            </span>
          </div>
        </div>
        <div className="eelex-asr-row">
          <span className="eelex-asr-speaker eelex-spk-b">队友</span>
          <div className="eelex-asr-blocks">
            <span className="eelex-asr-blk eelex-blk-b">收到，我来补控制</span>
          </div>
        </div>
      </div>

      <div className="eelex-stage-footer">
        <span className="eelex-stage-chip">说话人分轨</span>
        <span className="eelex-stage-chip">吸附字界</span>
        <span className="eelex-stage-chip eelex-chip-accent">术语库纠错</span>
      </div>
    </div>
  );
}

/** Interactive HTML+CSS mechanism diagram embedded inside Skill detail articles */
export function SkillWorkflowDemo({ skill }: { skill: SkillItem }) {
  if (skill.visualKind === "elx-cncolor") return null;

  return (
    <figure className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface-alt/40">
      <div className="eelex-poster-stage eelex-poster-demo">
        {skill.visualKind === "elx-level" ? <LevelStage /> : null}
        {skill.visualKind === "elx-magic-study" ? <MagicStudyStage /> : null}
        {skill.visualKind === "elx-skillpick" ? <SkillPickStage /> : null}
        {skill.visualKind === "elx-ezvideoedit" ? <EzVideoEditStage /> : null}
        {skill.visualKind === "2byteasr" ? <TwoByteAsrStage /> : null}
      </div>
      <figcaption className="border-t border-border bg-paper/80 px-4 py-2 text-xs text-muted">
        工作原理动态示意：{skill.name} 核心运转流程
      </figcaption>
    </figure>
  );
}
