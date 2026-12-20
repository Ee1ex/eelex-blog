export type SkillPoster = {
  top: string;
  sub: string;
  chips: readonly string[];
};

export type SkillItem = {
  slug: string;
  name: string;
  badge: string;
  tagline: string;
  cover?: string;
  poster?: SkillPoster;
  repo: string;
  installCmd: string;
  relatedPost?: string;
  intro: string;
  highlights: readonly string[];
  quickPrompt: string;
  compat: string;
};

export type SkillGroup = {
  num: string;
  title: string;
  items: readonly SkillItem[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    num: "01",
    title: "研发与知识工作流",
    items: [
      {
        slug: "elx-level",
        name: "elx-level",
        badge: "四级项目流程",
        tagline:
          "给 AI 编程项目选择刚好的流程强度，兼顾项目记忆与安全交付边界。",
        cover: "/content/elx-level-workflow-cover.png",
        repo: "https://github.com/Ee1ex/elx-level",
        installCmd: "git clone https://github.com/Ee1ex/elx-level.git",
        relatedPost: "elx-level-project-workflow",
        intro:
          "面向个人开发者与小型项目的四级项目工作流 Skill。通过 LEVEL 1–4 区分离线静态交付、持续运营、团队贡献与复杂自动化，为 AI 提供可接手的项目记忆（STATUS / state.json）与关键动作确认 Gate。",
        highlights: [
          "按责任模式分级，小改动不写重文档，高风险动作（推送、发布、权限与数据删除）必须显式确认。",
          "自带校验与指纹记录脚本，确保验证证据与当前代码一致，不再把旧测试误当通过。",
          "兼容 Codex、Claude Code、Cursor 与 Antigravity 等支持 SKILL.md 的主流宿主。",
        ],
        quickPrompt:
          "/elx-level 请先评估本仓库所属 LEVEL，梳理最小闭环范围与验收标准后再开始实现。",
        compat:
          "支持 Claude Code · Codex · Cursor · Antigravity · Python 3.10+",
      },
      {
        slug: "elx-magic-study",
        name: "elx-magic-study",
        badge: "飞书知识库",
        tagline:
          "魔法书屋 Magic Study：把飞书资料整理成可跨项目检索的知识库与图谱。",
        poster: {
          top: "FEISHU KNOWLEDGE · AGENT SKILL",
          sub: "链接收集 · 出处溯源 · 知识图谱 · 定时维护",
          chips: ["飞书文档", "多维表格", "跨项目检索"],
        },
        repo: "https://github.com/Ee1ex/elx-magic-study",
        installCmd: "git clone https://github.com/Ee1ex/elx-magic-study.git",
        relatedPost: "llm-wiki-notes-with-sources",
        intro:
          "连接飞书个人知识库，整理日常收集的网页链接与手工个人笔记；收集时支持补充调研，并按分类文档和动态表格沉淀推荐、清单与备注，让看过的文章不再吃灰。",
        highlights: [
          "区分「原始出处观点」「个人实践」与「待验证判断」，避免重复收藏互相污染。",
          "检索时同时给出“库内已有沉淀”与“网外补充推荐”，支持主题建议与图谱整理。",
          "支持定时检查与工作台偏好配置，首次使用引导授权绑定。",
        ],
        quickPrompt:
          "/elx-magic-study 帮我把这篇教程拆出核心出处与实操步骤，检查飞书库里是否已有相关主题笔记。",
        compat: "支持连接飞书知识库 · 兼容主流 SKILL.md Agent",
      },
      {
        slug: "elx-skillpick",
        name: "elx-skillpick",
        badge: "技能发现与选型",
        tagline:
          "结合飞书个人 Skill 收藏与网络来源，按项目需求发现、比较并按需安装 Skills。",
        poster: {
          top: "SKILL DISCOVERY · CURATION",
          sub: "读懂 SKILL.md · 横向对比 · 按需组合",
          chips: ["飞书收藏", "源文档补全", "组合推荐"],
        },
        repo: "https://github.com/Ee1ex/elx-skillpick",
        installCmd: "git clone https://github.com/Ee1ex/elx-skillpick.git",
        intro:
          "当你收藏了几十个 Agent Skill 链接却不知道新项目该配哪几个时，elx-skillpick 会自动读取来源仓库的 SKILL.md 或 README 补全名字与用途，再根据当前项目栈给出精简组合建议。",
        highlights: [
          "收藏只有裸链接也能自动补全真实功能摘要与适用边界。",
          "横向比较同类 Skill 优缺点，避免项目塞进彼此打架的重复规则。",
          "支持按需安装到本地或项目目录，保持工作区干净。",
        ],
        quickPrompt:
          "/elx-skillpick 我准备做一个 Next.js 静态文档站，帮我从收藏里挑 2-3 个最匹配的 Skill 并说明理由。",
        compat: "兼容飞书收藏表与 GitHub 公开 Skill 仓库",
      },
    ],
  },
  {
    num: "02",
    title: "设计与音视频工具",
    items: [
      {
        slug: "elx-cncolor",
        name: "elx-cncolor",
        badge: "111 色国风配色",
        tagline:
          "从色卡图抽取中国传统色名与 HEX/RGB，按色系智能选配中国风配色。",
        cover: "/content/cncolor-cover.png",
        repo: "https://github.com/Ee1ex/elx-cncolor",
        installCmd: "git clone https://github.com/Ee1ex/elx-cncolor.git",
        relatedPost: "elx-cncolor",
        intro:
          "内置 111 色中国传统色词库与可维护校验工具链的配色 Skill，既能从你上传的色卡图片提取准确色名与色值，也能直接按场景与色系生成对比度可控的国风调色盘。",
        highlights: [
          "111 个经过校验的传统色数据，彻底告别模型凭记忆乱编色值。",
          "支持按青绿、黛蓝、暖褐、朱砂等色系筛选并给出主色/底色/强调色搭配。",
          "附带色库维护与校验脚本，方便持续扩充专属色卡。",
        ],
        quickPrompt:
          "/elx-cncolor 为我的技术文章封面选一组低饱和青绿国风配色，并给出背景、标题与强调色 HEX。",
        compat: "独立本地色库 · 零外部 API 依赖 · 通用 SKILL.md",
      },
      {
        slug: "elx-ezvideoedit",
        name: "elx-EzVideoEdit",
        badge: "视频剪辑工作台",
        tagline:
          "配合 2ByteASR MCP 制作带字幕成片，一站生成标题、简介、Tags 与三比例封面。",
        poster: {
          top: "LOCAL VIDEO WORKBENCH · MCP",
          sub: "2ByteASR 字幕 · 标题简介 · 三比例封面 · 原片归位",
          chips: ["Windows 本地", "MCP 联动", "单目录交付"],
        },
        repo: "https://github.com/Ee1ex/elx-EzVideoEdit",
        installCmd: "git clone https://github.com/Ee1ex/elx-EzVideoEdit.git",
        intro:
          "面向 B 站、小红书与抖音创作者的 Windows 本地视频交付工作台 Skill。把录完的原片从识别字幕、校对压制到生成多平台标题简介和三比例封面收进一个单视频交付文件夹。",
        highlights: [
          "深度联动自研 2ByteASR MCP，自动完成中文语音转字幕与时间轴整理。",
          "一键产出适配横屏/竖屏平台的标题、简介、Tags 与三比例封面素材。",
          "原片自动移动归位，默认纯本地交付，不擅自接管平台上传。",
        ],
        quickPrompt:
          "/elx-ezvideoedit 处理我刚录好的演示视频，生成带字幕成片、B 站简介和横竖版封面建议。",
        compat: "Windows 本地运行 · 配合官方 2ByteASR MCP",
      },
      {
        slug: "2byteasr",
        name: "2ByteASR",
        badge: "兔白字幕 · 开源工具",
        tagline:
          "面向中文游戏实况的本地字幕识别与视频编辑工具，支持校对、说话人分轨与特效字幕。",
        poster: {
          top: "LOCAL ASR & SUBTITLE TOOL",
          sub: "中文游戏实况 · 说话人分轨 · 字幕校对 · 特效字幕",
          chips: ["本地运行", "开源源码", "MCP 能力"],
        },
        repo: "https://github.com/Ee1ex/2ByteASR",
        installCmd: "git clone https://github.com/Ee1ex/2ByteASR.git",
        intro:
          "兔白字幕（2ByteASR）是针对中文口语与游戏实况场景打造的本地字幕识别与编辑工具，既可独立用于字幕校对与特效压制，也作为底层 MCP 服务支撑 elx-EzVideoEdit 自动化交付。",
        highlights: [
          "本地离线识别，无需按分钟向云端付费，适合长时长游戏实况与录屏。",
          "支持多说话人分轨与可视化校对，大幅减少手动打轴耗时。",
          "开源源码可二次扩展，支持与 AI Agent 工作流无缝衔接。",
        ],
        quickPrompt:
          "打开 GitHub 仓库查看最新环境配置与源码启动说明（当前提供源码，暂无公开安装包）。",
        compat: "本地源码运行 · Windows 优先适配",
      },
    ],
  },
];

export type SkillDetailRecord = SkillItem & {
  groupNum: string;
  groupTitle: string;
};

export const allSkills: readonly SkillDetailRecord[] = skillGroups.flatMap(
  (group) =>
    group.items.map((item) => ({
      ...item,
      groupNum: group.num,
      groupTitle: group.title,
    })),
);

export function getSkillBySlug(slug: string): SkillDetailRecord | undefined {
  return allSkills.find((item) => item.slug === slug);
}

export function getStaticSkillParams() {
  return allSkills.map((item) => ({ slug: item.slug }));
}
