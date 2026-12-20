# DEV-20261221-01：D1 六频道静态站点升级技术方案

## 文档信息

- ID：`DEV-20261221-01`
- 状态：Approved
- 创建日期：2026-12-21
- 更新日期：2026-12-21
- 关联文档：[`PRD.md`](PRD.md)、[`REQ-20261221-01-d1-portal-upgrade.md`](REQ-20261221-01-d1-portal-upgrade.md)、[`BUG-20260823-01-stale-netlify-domain.md`](BUG-20260823-01-stale-netlify-domain.md)

## 架构与模块拆解

### 1. 静态数据层（`src/site/`）
- `src/site/profile.ts`：升级为创作者公开资料单一事实源，收录定位「独立工具创作者 · 内容分享者」、简介、邮箱 `eelex0324@gmail.com`、微信 `elx7788`（合作与产品咨询）、B 站主页 `わ小米粥`、小红书主页、抖音号 `27251450556`、GitHub `Ee1ex`。
- `src/site/skills.ts`（新增）：维护 `Elx-Skill` 分组数据（`01 研发与知识工作流` / `02 设计与音视频工具`）与 6 款开源项目的完整二级详情结构（简介、亮点、安装命令、GitHub 链接、快速上手 Prompt、兼容说明、关联文章 slug、封面/排版海报元数据），供 `/skills`、`/skills/[slug]` 和 `⌘K` 命令搜索共享。
- `src/site/models.ts`（新增）：维护 4 大实战场景模型分工与右栏主力工作流摘要。
- `src/site/sucraft.ts`（新增）：维护 SU-CRAFT 非敏感产品特性、出图工作流亮点与微信 `elx7788` 咨询配置。
- `src/site/seo.ts`：将 `siteUrl` 更新为 `https://eelex-journal-hub.netlify.app/`。

### 2. 背景波浪动效根因与方案（`src/components/ambient-waves.tsx`）
- **根因事实**：本机 Windows 注册表 `MinAnimate=0` 会使 Chromium 自动命中 `@media (prefers-reduced-motion: reduce)`，从而冻结纯 CSS `@keyframes` 波浪动画。
- **方案**：
  - 全站保留 `@media (prefers-reduced-motion: reduce)` 全局无障碍样式保护（兼容 `tests/design-tokens.test.ts`）。
  - `DisplaySettings` 的背景模式扩展为 `waves`（默认：淡蓝动态波浪）、`banner`（横幅壁纸）、`solid`（纯色背景）；首次加载内联脚本默认写入 `waves`。
  - `AmbientWaves` 渲染顶部 + 底部各双层无缝 `width: 200%` 双周期 SVG 波浪，通过轻量化 `requestAnimationFrame` 直接更新 GPU 合成 `transform: translate3d(-x%, 0, 0)`（页面不可见自动暂停，切换至 `solid`/`banner` 立即停止并隐藏），确保在 `MinAnimate=0` 环境下依然肉眼清晰流动且不触发重排。

### 3. 全站共享壳与交互组件（`src/components/`）
- `brand-logo.tsx`（新增）：`48×30px` 定制几何 `ELX` 矢量 SVG 徽标（双层微倒角外框 + 折线 `E·L·X` + 角标星芒，自动跟随主题反色）。
- `site-header.tsx`：重构为与下方三栏 0px 对齐的扁平 6 频道顶栏（带平滑滑动指示底板）、`⌘K` 命令面板触发按钮、主题/显示设置与带过渡动效的移动端悬浮抽屉。
- `command-palette.tsx`（新增）：原生 `<dialog>` 实现的 `⌘K / Ctrl+K` 全局命令面板，聚合全部文章、Elx-Skill、SU-CRAFT、模型推荐、关于我与归档入口；支持 `↑↓ / Enter / Esc`、焦点归还与背景滚锁。
- `discovery-survey.tsx`（新增）：右下角低侵入小采访弹窗「你是怎么发现 Eelex Blog 的？」，支持桌面端自动柔和入场、移动端不遮挡首屏、点选致谢与 `localStorage` 持久化，并支持从页脚/关于页重新触发。
- `content-card.tsx` & `content-discovery.tsx`：升级支持 `list`（单列长条）与 `grid`（两列大卡）双视图无缝切换，保持分类筛选状态。
- `article-reader-shell.tsx`（新增）：为 `/content/[slug]` 注入顶部 2px 滚动阅读进度条、`Aa` 字体（无衬线/衬线）与字号调节、以及基于 `repository.getSource(slug)` 的真实「一键复制 Markdown」按钮。
- `copy-button.tsx`（新增）：统一客户端剪贴板复制与即时文案反馈组件（复用在邮箱、微信号、抖音号、安装命令与 Prompt 上）。
- `knowledge-sidebars.tsx`：左栏改为紧凑名片（`独立工具创作者 · 内容分享者` 单行不换行）+「关于我 / 复制邮箱」按钮 + 内容分类；右栏改为无敏感数据的站点概览 + 主力工作流速览；补充移动端紧凑名片栏组件。

### 4. 新增与更新页面路由（`src/app/`）
- `/`（`page.tsx`）：三栏首页（顶部 SU-CRAFT / Elx-Skill 精简置顶双卡 + 支持单列/两列切换的内容发现流 + 左右侧栏 + 移动端顶部名片）。
- `/su-craft`（`su-craft/page.tsx`）：去敏化 SU-CRAFT 产品功能与微信 `elx7788` 咨询页。
- `/skills`（`skills/page.tsx`）与 `/skills/[slug]`（`skills/[slug]/page.tsx`，`dynamicParams = false` + `generateStaticParams`）：Oil Skill 风格图文大卡目录与独立小博客详情页。
- `/guides`（`guides/page.tsx`）：实战指南一级目录页（默认两列大卡，支持切换单列长条，点击卡片跳 `/content/[slug]`）。
- `/models`（`models/page.tsx`）：4 场景模型推荐与工作流页。
- `/about`（`about/page.tsx`）：升级为含 B 站、小红书、抖音、GitHub、邮箱、微信（合作与产品咨询）6 卡与「打开小采访」入口的关于我页。
- `sitemap.ts`：补全 `/su-craft`、`/skills`、`/skills/[slug]`、`/guides`、`/models`、`/archive` 静态索引。

### 5. 设计 Token 与测试契约同步
- 更新 `src/app/globals.css` 语义变量（淡海盐蓝画布 `#eef4fb` / 深海蓝暗色 `#0e141f`、微描边双层卡片投影与悬停阴影），保证全部文本与分类组合 WCAG AA 对比度 `>= 4.5:1`。
- 按批准的新需求同步更新 `tests/design-tokens.test.ts`、`tests/app-shell.test.tsx`、`tests/page-shells.test.tsx`、`tests/profile.test.ts`、`tests/reference-experience.test.tsx`、`tests/seo.test.ts`，并补充新路由与 `Elx-Skill` 详情页契约测试。

## 验证方案

1. 运行 `corepack pnpm check`（Prettier、Next typegen + tsc、ESLint、Vitest、Next static build），并通过 `elx-level` `workflow.py verify` 记录指纹验证证据。
2. 启动静态导出产物本地预览服务，使用浏览器实机验证桌面 `1440×900` 与手机 `390×844` 页面渲染、无溢出无报错，并通过连续时间间隔采样验证背景 SVG 波浪的 `transform` 与画面确实在平滑移动。
3. 运行 `git diff --check` 与文档收尾门禁核对。
