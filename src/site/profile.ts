export type SocialLinkItem =
  | {
      id: string;
      label: string;
      sublabel: string;
      kind: "link";
      href: string;
      icon: "bilibili" | "xiaohongshu" | "github";
    }
  | {
      id: string;
      label: string;
      sublabel: string;
      kind: "copy";
      copyValue: string;
      toastMessage: string;
      icon: "douyin" | "email" | "wechat";
    };

export const publicProfile = {
  name: "Eelex",
  role: "独立工具创作者 · 内容分享者",
  introduction:
    "在代码、效率工具与 AI 工作流之间，记录那些真正省时间的小工具与思考。",
  aboutHeadline: "你好，我是 Eelex",
  aboutIntro:
    "热爱折腾效率工具、AI 工作流与视频创作的独立开发者。这里集中放我的开源 Skill、插件项目与日常踩坑笔记。",
  email: "eelex0324@gmail.com",
  wechat: "elx7788",
  learningFocus: [
    "持续迭代 SketchUp 全屋定制插件 SU-CRAFT 与出图模板工作流。",
    "维护 Elx-Skill 开源工作流集合与 2ByteASR 本地字幕工具。",
    "在 B 站、小红书、抖音和博客同步分享实用工具与创作心得。",
  ],
  skills: ["AI 工作流", "Agent Skills", "效率插件", "前端与内容表达"],
  avatar: {
    src: "/ee1ex-github-avatar.png",
    alt: "Eelex 的 GitHub 头像",
  },
  socialLinks: [
    {
      id: "bilibili",
      label: "哔哩哔哩 · わ小米粥",
      sublabel: "space.bilibili.com/26581522",
      kind: "link",
      href: "https://space.bilibili.com/26581522",
      icon: "bilibili",
    },
    {
      id: "xiaohongshu",
      label: "小红书主页",
      sublabel: "图文分享与效率日常",
      kind: "link",
      href: "https://www.xiaohongshu.com/user/profile/685bdeda0000000007031b81",
      icon: "xiaohongshu",
    },
    {
      id: "douyin",
      label: "抖音",
      sublabel: "抖音号：27251450556",
      kind: "copy",
      copyValue: "27251450556",
      toastMessage: "已复制抖音号：27251450556",
      icon: "douyin",
    },
    {
      id: "github",
      label: "GitHub · Ee1ex",
      sublabel: "github.com/Ee1ex",
      kind: "link",
      href: "https://github.com/Ee1ex",
      icon: "github",
    },
    {
      id: "email",
      label: "电子邮箱",
      sublabel: "eelex0324@gmail.com",
      kind: "copy",
      copyValue: "eelex0324@gmail.com",
      toastMessage: "已复制邮箱：eelex0324@gmail.com",
      icon: "email",
    },
    {
      id: "wechat",
      label: "微信（合作与产品咨询）",
      sublabel: "elx7788",
      kind: "copy",
      copyValue: "elx7788",
      toastMessage: "已复制微信号：elx7788",
      icon: "wechat",
    },
  ] satisfies readonly SocialLinkItem[],
  contacts: [
    {
      label: "GitHub",
      href: "https://github.com/Ee1ex",
      external: true,
    },
    {
      label: "B 站",
      href: "https://space.bilibili.com/26581522",
      external: true,
    },
    {
      label: "邮箱",
      href: "mailto:eelex0324@gmail.com",
      external: false,
    },
  ],
  projects: [
    {
      label: "GitHub 项目",
      description: "查看 Eelex 已公开的 Elx-Skill 与效率工具仓库",
      href: "https://github.com/Ee1ex",
      external: true,
    },
  ],
  feedback: {
    label: "通过 GitHub 反馈",
    href: "https://github.com/Ee1ex",
    external: true,
  },
} as const;
