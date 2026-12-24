# REQ-20261224-01：旧学习笔记清理、实战与 Skill 长文重写、动态卡片与模型推荐更新

## 文档信息

- ID：`REQ-20261224-01`
- 状态：Done（用户已完成本地预览验收，已沉淀长期写作/封面规范并授权推送上线）
- 创建日期：2026-12-24
- 更新日期：2026-12-24
- 关联文档：[`PRD.md`](PRD.md)、[`REQ-20261221-01-d1-portal-upgrade.md`](REQ-20261221-01-d1-portal-upgrade.md)、[`PROG-20261224.md`](PROG-20261224.md)

## 目标

清理首页/实战指南中两篇不再保留的学习笔记，基于作者 6 个 GitHub 仓库的一手 README 资料按 `oil-write` 与 `oil-tone` 规范重写 2 篇实战指南与 6 篇 Elx-Skill 深度长文，补齐定制 SVG 流程图、实机截图与 HTML+CSS 动态功能展示卡片，并同步更新模型推荐配置，仅交付本地预览版不上线部署。

## 范围

1. **删除旧文章与无用素材**：
   - 删除 `content/llm-wiki-notes-with-sources.mdx`、`content/tim-first-video.mdx` 及 `public/content/` 下对应图片（共 9 张）。
   - 移除 `src/site/skills.ts` 中 `elx-magic-study` 指向旧文的 `relatedPost` 引用。
2. **模型推荐与右侧主力工作流更新**：
   - `01 主 Agent 需求拆解与方案规划` 更新为 `Antigravity + Gemini Neon High`。
   - `02 工程实现与多文件改造` 更新为 `Gemini Helium / Codex + gpt sol`。
   - 同步更新右侧栏 `sidebarWorkflowHighlights`。
3. **动态 HTML+CSS Skill 展示卡片与 Skill 详情页升级**：
   - 将 `src/components/skill-poster.tsx` 升级为按每款 Skill 核心业务定制的纯 HTML+CSS 动态视觉卡片（支持暗色主题与 `prefers-reduced-motion`）。
   - 新增 `content/skills/*.mdx`（6 篇）与 `src/site/skill-docs.ts` 校验/目录提取模块；将 `/skills/[slug]` 升级为完整 MDX 渲染 + 目录导航 + 返回顶部 + 一键复制 Markdown。
4. **内容重写与定制配图**：
   - 实战指南重写：`elx-level-project-workflow.mdx`（同步至 v3.2）、`elx-cncolor.mdx`。
   - Skill 详情页深度长文：`elx-level`、`elx-magic-study`（v1.0.2）、`elx-skillpick`（v0.1.1）、`elx-cncolor`、`elx-ezvideoedit`（MCP 0.9.1）、`2byteasr`（如实注明原作者 `NOTBAD314/2ByteASR` 及 Eelex 的 PR #8 贡献）。
   - 绘制/升级 13 张定制 SVG 流程图与结构图，并本地化引入仓库实机截图与操作动图 7 张。
5. **校验根因修复**：
   - 修复 `src/content/repository.ts` 与 `src/site/skill-docs.ts` 未先剥离 fenced code blocks 导致代码块内 `# ` 注释误触 `h1` 校验的根因缺陷。

## 非目标

- 未经用户验收确认前，不执行 `git push` 或生产上线部署。
- 不修改博客整体三栏骨架、SU-CRAFT 专栏及关于我页面。

## 验收标准

1. `corepack pnpm check`（Prettier、Next typegen、TypeScript、ESLint、Vitest 全部用例、`next build` 静态导出）全部通过。
2. 静态导出产物中 `/guides`、`/` 仅保留 2 篇核心实战指南，`/skills` 6 张卡片均展示动态 HTML+CSS 视觉舞台，6 个 `/skills/[slug]` 具备完整 `##`/`###` 多级图文内容与目录，`/models` 及右侧栏显示更新后的主力组合。
3. 本地预览服务可访问，真实浏览器检查无坏图、无控制台错误、无横向溢出。

## 验收结果与验证证据

- `corepack pnpm check` 通过：Prettier 全通过、`tsc --noEmit` 0 error、ESLint 0 error、13 份 Vitest 共 44 项测试全绿、`next build` 静态导出 21 个页面至 `out/`。
- 生产发布与线上回读：经用户验收本地预览并授权上线后，提交推送至 GitHub `main@9e74079`，自动触发 Netlify 站点 `eelex-journal-hub`（`daf874c1-cc8d-4548-9127-1d7d9b7d173e`）生产部署 `6b2cb9a9794c2967610e3bea`（`state: ready`，24 秒完成）。
- 线上全量实测：`https://eelex-journal-hub.netlify.app/` 全部 6 个频道、6 个 `/skills/[slug]`、2 个 `/content/[slug]`、`/archive`、`/search`、`/robots.txt`、`/sitemap.xml`、`/rss.xml` 及全部新封面/图标资源均返回 HTTP `200`；两篇已删旧文返回 HTTP `404`；线上 `/models` 实测包含 `Antigravity + Gemini Neon High` 与 `Gemini Helium / Codex + gpt sol`。

## 遗留问题

- 已沉淀 [`docs/ai-rules/article-and-cover-standard.md`](ai-rules/article-and-cover-standard.md) 供后续新文章与 Skill 封面复用；当前无阻塞遗留项。
