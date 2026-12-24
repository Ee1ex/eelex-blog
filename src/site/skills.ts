export type SkillVisualKind =
  | "elx-level"
  | "elx-magic-study"
  | "elx-skillpick"
  | "elx-cncolor"
  | "elx-ezvideoedit"
  | "2byteasr";

export type SkillItem = {
  slug: string;
  name: string;
  badge: string;
  version: string;
  tagline: string;
  visualKind: SkillVisualKind;
  cover?: string;
  repo: string;
  upstreamRepo?: string;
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
        version: "v3.2",
        tagline:
          "给 AI 编程项目选择刚好的流程强度，兼顾双层项目记忆与安全交付边界。",
        visualKind: "elx-level",
        cover: "/content/elx-level-light.png",
        repo: "https://github.com/Ee1ex/elx-level",
        installCmd: "git clone https://github.com/Ee1ex/elx-level.git",
        relatedPost: "elx-level-project-workflow",
        intro:
          "面向个人开发者的四级项目工作流 Skill（当前 v3.2）。用项目责任而不是代码量决定流程强度：普通进度留在 AUTO 连续推进，双层记忆支持跨会话接管，高风险动作与公开 GitHub 交付统一进入确认 Gate。",
        highlights: [
          "按责任模式划分 LEVEL 1–4：区分离线静态交付、长期持续运营、已有团队仓库与复杂自动化编排。",
          "建立「稳定认知层 + 演进记录层」双层记忆，新会话从事实与验证证据直接续做，不必靠聊天记录重猜。",
          "v3.0+ 支持按需路由 oil 开发技能，并把推送、发布、权限与不可逆变更统一收口到确认 Gate。",
        ],
        quickPrompt:
          "/elx-level 请先评估本仓库所属 LEVEL，梳理最小闭环范围与验收标准后再开始实现。",
        compat:
          "支持 Codex · Claude Code · Cursor · Antigravity · 仅依赖 Python 3.10+ 标准库",
      },
      {
        slug: "elx-magic-study",
        name: "elx-magic-study",
        badge: "飞书知识库",
        version: "v1.0.2",
        tagline:
          "魔法书屋 Magic Study：把收藏链接、个人清单与补充调研整理成可追溯的飞书知识库与图谱。",
        visualKind: "elx-magic-study",
        repo: "https://github.com/Ee1ex/elx-magic-study",
        installCmd: "git clone https://github.com/Ee1ex/elx-magic-study.git",
        intro:
          "连接飞书云文档的个人知识库 Skill（简称 elx-ms，当前 v1.0.2）。把平时随手存下的文章、视频与个人清单按主题分书架并保住出处，支持收集时补充调研、一键生成可点击知识图谱与定时草稿巡检。",
        highlights: [
          "按「书屋管理 / 链接资料 / 个人记录」清晰分架，跨主题资料只留一份主笔记并记录出处与原话。",
          "v1.0.1+ 支持收集时顺手做补充调研，检索推荐分别给出“库内已有内容”与“网上新候选”。",
          "可生成本地交互式知识图谱 HTML，并可配置定时整理小闹钟（默认只出草稿，确认后才写入）。",
        ],
        quickPrompt:
          "用 $elx-magic-study 整理这篇文章，说明它解决什么问题、准备放进哪个书架，先给我看入库预览。",
        compat:
          "需飞书账号 · 官方 lark-cli · Node.js 22+ · 兼容主流 SKILL.md Agent",
      },
      {
        slug: "elx-skillpick",
        name: "elx-skillpick",
        badge: "技能发现与选型",
        version: "v0.1.1",
        tagline:
          "结合飞书个人 Skill 收藏与网络来源，先实读源文档核验再给出精简组合，确认后按需安装。",
        visualKind: "elx-skillpick",
        repo: "https://github.com/Ee1ex/elx-skillpick",
        installCmd:
          "npx skills add Ee1ex/elx-skillpick --skill elx-skillpick --agent codex",
        intro:
          "帮你从几十条 Skill 收藏和海量网络仓库里挑出当前项目真正够用的组合。每次使用先在线读取最新飞书收藏，即使只有裸链接也会打开源仓库查看 SKILL.md 或 README，核实用途与边界后再给你选。",
        highlights: [
          "先拆解当前项目需求，再同步在线读取个人飞书收藏表并用 find-skills 搜索网络补漏。",
          "不凭链接标题猜功能：实读源仓库 SKILL.md/README，普通文章或打不开的链接明确标注待核实。",
          "找技能、装技能、做开发严格分步，收到你明确选择后才下载到当前项目，不覆盖本地改过的文件。",
        ],
        quickPrompt:
          "使用 $elx-skillpick，结合我要做的个人博客需求，在线读取飞书收藏并配合 find-skills 给出精简技能组合清单，先不要安装。",
        compat:
          "Node.js 22+ · 飞书收藏模式需官方 lark-cli（也支持纯网络检索模式）",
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
        version: "111 色库",
        tagline:
          "从色卡图逐行抽取中国传统色名与 HEX/RGB，配合程序化校验与五角色国风配色方案。",
        visualKind: "elx-cncolor",
        cover: "/content/cncolor-cover-v2.jpg",
        repo: "https://github.com/Ee1ex/elx-cncolor",
        installCmd: "git clone https://github.com/Ee1ex/elx-cncolor.git",
        relatedPost: "elx-cncolor",
        intro:
          "内置 111 色、11 色系结构化中国传统色库的配色 Skill。既能逐行识别色卡图并自动核对 HEX 与 RGB 一致性，也能在国风海报、东方审美 UI 与品牌设计中按「主色 / 辅色 / 强调色 / 背景 / 文字」输出准确色值。",
        highlights: [
          "111 条带色系（category）、拼音（pinyin）、来源行号与别名的结构化记录，告别模型凭记忆编色值。",
          "自动校验 HEX 与 RGB 是否一致，低清、歧义或冲突条目显式标记 needs_review，绝不静默乱改。",
          "内置 validate / render / test 校验链，一条 make all 同步维护 JSON 机器库与 Markdown 浏览版。",
        ],
        quickPrompt:
          "请使用中国风颜色库，为清明节湖边亭子设计一组绿色配色，并按主色/辅色/强调色/背景/文字给出传统色名、HEX 与 RGB。",
        compat: "独立本地色库 · 零外部 API 依赖 · Python 3.x · 通用 SKILL.md",
      },
      {
        slug: "elx-ezvideoedit",
        name: "elx-EzVideoEdit",
        badge: "视频剪辑工作台",
        version: "MCP 0.9.1",
        tagline:
          "串联 2ByteASR MCP 完成识别、校对、停顿剪切与导出，打包文案与三比例封面的单目录交付。",
        visualKind: "elx-ezvideoedit",
        repo: "https://github.com/Ee1ex/elx-EzVideoEdit",
        installCmd: "git clone https://github.com/Ee1ex/elx-EzVideoEdit.git",
        intro:
          "面向 Windows 的 Codex Skill 与本地视频交付工作台。通过 2ByteASR MCP 自动衔接三路识别、字幕校对、停顿剪切、带字幕成片导出、发布文案与三比例封面，最后整理出一个保留原片和可编辑工程的单视频交付目录。",
        highlights: [
          "13 个独立制作接口已通过 PR #8 合入 2ByteASR 官方 Windows 0.9.1，可直接联动原生客户端。",
          "一次输出成片、原片归位、SRT 字幕、5 个标题/3 条简介/tags、16:9 / 4:3 / 3:4 三比例封面与 .2byteproj 工程。",
          "默认纯本地交付不自动上传平台，超时或任务状态不明先查原任务，不重复跑识别或付费请求。",
        ],
        quickPrompt:
          "$elx-ezvideoedit 剪辑 D:\\Videos\\demo.mp4，保留原意、清理明显停顿，生成字幕、5 个标题、3 条简介、tags 和三比例封面，仅本地交付。",
        compat:
          "Windows x64 · Node.js 22+ · 配合 2ByteASR 官方 0.9.1 MCP（封面生成需宿主支持生图）",
      },
      {
        slug: "2byteasr",
        name: "2ByteASR",
        badge: "兔白字幕 · 开源工具",
        version: "v0.7.2 / 0.9.1",
        tagline:
          "面向中文游戏实况与多人对话的免费本地字幕工作台：说话人分轨、逐字切分、多模型对照与直接剪片。",
        visualKind: "2byteasr",
        repo: "https://github.com/Ee1ex/2ByteASR",
        upstreamRepo: "https://github.com/NOTBAD314/2ByteASR",
        installCmd: "git clone https://github.com/NOTBAD314/2ByteASR.git",
        intro:
          "由 NOTBAD314 开源维护的免费桌面字幕软件（兔白字幕），我为其贡献了 PR #8 的 13 个 MCP 独立制作工具链并同步维护配套实践。专为游戏实况、直播回放和多人对话打造，支持本机离线识别、说话人分轨、字级对齐切分与多模型候选对照。",
        highlights: [
          "NVIDIA 显卡本机可跑 MOSS + FireRedASR2-AED + Qwen3-ASR 三路方案：免费离线、分说话人、逐字对齐且可对照改字。",
          "内置字界吸附剃刀、直接时间轴剪视频、游戏术语库纠错与 B 站弹幕切片助手，无需反复切软件。",
          "支持导出 SRT / ASS / TXT / JSON 及压制 MP4 / MKV / MOV，并可通过 MCP 与外部 AI 工作台协作。",
        ],
        quickPrompt:
          "下载官方 Windows 安装包（或 Mac Apple 芯片实验版），首次启动按显卡条件选定识别方案，拖入视频即可体验全流程。",
        compat:
          "Windows 10 22H2+ (64 位正式版) · macOS 15+ Apple 芯片实验版 · GPL-3.0-only",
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
