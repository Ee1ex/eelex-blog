# REQ-20261221-01：Eelex Blog D1 全面体验升级（六频道路由、Elx-Skill 二级页、淡蓝波浪背景与域名修复）

## 文档信息

- ID：`REQ-20261221-01`
- 状态：Done
- 创建日期：2026-12-21
- 更新日期：2026-12-21
- 关联文档：[`PRD.md`](PRD.md)、[`DEV-20261221-01-d1-portal-upgrade.md`](DEV-20261221-01-d1-portal-upgrade.md)、[`BUG-20260823-01-stale-netlify-domain.md`](BUG-20260823-01-stale-netlify-domain.md)

## 目标

基于已验收的 D1 本地交互预览方案，在保持纯静态 Next.js 导出（`output: "export"`）与三栏知识库骨架的前提下，将 Eelex Blog 升级为面向创作者与读者的六频道静态站点，并同步修复历史遗留的失效生产域名（`BUG-20260823-01`）。

## 范围

1. **视觉与全局壳升级**：
   - 画布升级为淡海盐蓝氛围底色（亮色 `#eef4fb` 渐变 / 暗色 `#0e141f` 深海蓝）配高对比纯白/深蓝卡片与双层微投影（悬停浮起区分可点击边界）。
   - 新增全站顶部 + 底部多层无缝动态 SVG 波浪背景（默认启用，可在显示设置中切换「动态波浪 / 横幅壁纸 / 纯色背景」），解决 Windows `MinAnimate=0` 导致纯 CSS 波浪静止的问题。
   - 左上角品牌图标升级为包含 `E · L · X` 字母的定制几何 SVG 徽标。
   - 顶栏宽度与下方三栏左右外边缘 0px 对齐；采用扁平 6 频道一级导航：`首页`（`/`）、`SU-CRAFT`（`/su-craft`）、`Elx-Skill`（`/skills`）、`实战指南`（`/guides`）、`模型推荐`（`/models`）、`关于我`（`/about`）+ 右侧全局 `⌘K` 命令搜索弹窗与显示设置。
   - 左侧个人资料副标「独立工具创作者 · 内容分享者」保持单行不换行；移动端顶部补回紧凑个人名片并支持顺滑悬浮导航抽屉。
2. **新增与升级频道**：
   - **`/su-craft`（SU-CRAFT 专栏）**：仅展示产品面向全屋定制设计师的核心省手画功能、轻量化出图工作流与微信购买咨询方式（微信号 `elx7788` + 一键复制）；严禁展示价格、用户数、会员数或试用统计等敏感数据。
   - **`/skills` 与 `/skills/[slug]`（Elx-Skill 图文大卡目录与独立小博客详情页）**：参考 Oil Skill 风格按场景分组陈列 5 款自研开源 Skill（`elx-level`、`elx-magic-study`、`elx-skillpick`、`elx-cncolor`、`elx-EzVideoEdit`）及 `2ByteASR`，提供卡片一键复制安装命令；点击卡片进入独立静态二级页展示完整介绍、效果、GitHub 链接、安装命令与快速上手示例。
   - **`/guides`（实战指南一级页）与首页双视图切换**：首页与实战指南均支持在「单列长条卡片」与「两列大卡片」之间切换，点击卡片进入独立二级文章详情页 `/content/[slug]`。
   - **`/content/[slug]`（二级文章详情页增强阅读器）**：在原有目录、复制链接与上下篇基础上，新增 `Aa` 字体（无衬线/衬线）与字号调节、一键复制文章真实 Markdown 原文、顶部阅读进度条。
   - **`/models`（模型推荐页）**：按 4 大真实高频场景展示主力模型分工与工作流搭配。
   - **`/about`（关于我页）**：不含任何简历信息，展示 Eelex 个人简介与 6 个真实平台/联系入口（B 站 `わ小米粥`、小红书、抖音号 `27251450556`、GitHub `Ee1ex`、邮箱 `eelex0324@gmail.com`、微信合作与产品咨询 `elx7788`）。
   - **右下角小采访弹窗**：低侵入圆角胶囊单选卡片「你是怎么发现 Eelex Blog 的？」，桌面端柔和入场、移动端不遮挡首屏（可通过页脚或关于页按钮手动呼出），状态本地持久化于 `localStorage`。
3. **缺陷顺修**：
   - 修复 `BUG-20260823-01`：将 `src/site/seo.ts` 与 `README.md` 中的站点基址更新为正式生产域名 `https://eelex-journal-hub.netlify.app/`，并将新增公开静态路由纳入 `sitemap.xml`。

## 非目标

- 不引入数据库、自建后端、登录系统、在线支付、评论系统或服务端调研统计接口。
- 不展示简历、学历、电话、求职意向或 SU-CRAFT 价格及后台用户统计数据。
- 未经用户明确授权，不执行 `git push` 或远程生产部署。

## 验收标准

1. `corepack pnpm check`（格式、类型、ESLint、Vitest、静态构建 `next build`）全部通过并输出静态 `out/` 目录。
2. 所有 6 个一级路由及 `/skills/[slug]`、`/content/[slug]`、`/archive`、`/search`、`/rss.xml`、`/sitemap.xml` 静态导出并可访问。
3. 真实浏览器（桌面 `1440×900` 与手机 `390×844`）无控制台错误、无横向溢出、无坏图；实测连续多帧验证淡蓝背景 SVG 波浪确实在平滑移动。
4. 文档（`PRD.md`、`docs/README.md`、`PROG-20261221.md`、`BUG-20260823-01` 与 `.elx-level` 状态）完成同步收尾。

## 验收结果与验证证据

- `corepack pnpm check`（Prettier、Next typegen + TypeScript、ESLint、13 份 Vitest 共 41 项测试、Next.js 16 静态导出 23 个页面至 `out/`）通过，并由 `elx-level` `workflow.py verify` 绑定当前任务与文件指纹记录。
- 浏览器实机验收（`1440×900` 桌面与 `390×844` 移动端）：全部 6 个频道页面与 `/skills/elx-level` 渲染完整、无横向溢出、无坏图；连续 3.75 秒 6 帧序列图确认顶部与底部双层淡蓝 SVG 波浪平滑流动，解决 Windows `MinAnimate=0` 导致纯 CSS 波浪静止的问题。
- 已修复手机 390px 顶栏品牌名裁切问题并复截确认完整显示 `Eelex Blog`。
- 生产发布与线上回读：经用户本地验收并授权上线后，已合入并推送 `main@97f50a8`，Netlify 生产部署 `6b281a837466e4b985832e5e` 状态为 `ready`；线上 `sitemap.xml` 全部 17 个 URL 及 `/search`、`/robots.txt`、`/sitemap.xml`、`/rss.xml` 均实测返回 HTTP 200，同步关闭 `BUG-20260823-01`。

## 遗留问题

- 无（已完成生产部署与线上全路由验收）。
