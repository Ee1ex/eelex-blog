# Eelex Blog 新文章与 Skill 视觉配图写作规范

本文档沉淀自 `REQ-20261224-01` 的真实改稿与封面打磨经验，适用于本仓库所有新增或改写的**实战指南（`content/*.mdx`）**与 **Elx-Skill 详情页（`content/skills/*.mdx` + `src/components/skill-poster.tsx`）**。

## 1. 写作方法与结构标准（`oil-write` + `oil-tone`）

1. **先规划再动笔**：写任何新文章或 Skill 介绍前，先定「一句话主心骨 → `##` / `###` 多级大纲 → 配图清单」。
2. **一手事实源优先**：优先基于作者 GitHub 仓库 `README.md`、实测数据或作者原话整理，不编造踩坑经历、用户反馈或未测指标；涉及协作或上游开源项目（如 `NOTBAD314/2ByteASR`）必须如实写明原创归属与个人贡献边界。
3. **按读者推进节奏组织 `##` / `###`**：推荐路径为「遇到什么卡点 → 直观成品/体感 → 核心机制拆解 → 上手步骤与命令 → 使用边界与限制」，确保自动目录（TOC）连读通顺。
4. **文内配图贴合内容**：
   - 每篇实战指南与 Skill 长文均须配备能直观解释原理的定制 SVG 流程图/结构图，或仓库真实界面截图/操作动图。
   - 所有图片落地在 `public/content/`，使用 `/content/...` 路径并附清晰替代文本。
   - 表格与列表不双写复述；避免 AI 套话、夸张推销词与“接下来我们来看看”式串场废话。

## 2. 封面视觉与排版准则

### 2.1 外层封面 vs 文内演示严格分层

- **外层卡片封面（首页 / 实战指南 / Elx-Skill 目录）**：承担“视觉记忆点 + 点击欲”，必须有鲜明主题画面与清晰大字，不把所有卡片做成同一套灰白 UI 占位模板。
- **文内动态功能示意（`SkillWorkflowDemo`）**：HTML+CSS 制作的交互机理演示图下沉放进 Skill 详情页正文，用来帮读者快速看懂工具运转方式，不替代外层封面。

### 2.2 全站统一浅色通透基调 + 单品独立色相

- Eelex Blog 整体为淡海盐蓝（`#eef4fb`）浅色通透风格，封面底色须保持**偏浅、通透、低暗压感**，配高对比深色标题字，避免大面积暗黑底显得突兀。
- 浅色基调下，不同文章或 Skill 仍须各自拥有**独立色相与视觉世界**（如晴空草绿、瓷白冰蓝、奶油薄荷、宣纸暖白、粉紫柔光、淡紫薰衣草），防止颜色趋同。

### 2.3 构图与防遮挡红线

- **文字区严格收紧在左侧 `≤48%`（大图 `≤44%`）**，图片配合 `object-right`（主体画面居右 `55%` 区域），左侧叠加柔和浅色磨砂渐变（scrim），保证大字永远不遮挡树屋、图标或核心主体。
- **实战指南封面必须带简洁干净的大字**：通过 `src/components/content-card.tsx` 的 `guideCoverLabels` 为每篇实战指南配置简洁标题与短副标（兼顾两列大卡与单列长条），避免“图片里什么字都没有”的空图感，同时保持克制留白。

### 2.4 画风与官方图标复用原则

- **插画画风**：偏日系清透 / 京阿尼明快动画背景风，或干净明亮的现代产品/玻璃建筑插画，避免厚重油画/厚涂技法与昏暗色调。
- **官方品牌图标优先直接复用**：涉及飞书、开源软件等已有高辨识度图标的项目，直接拉取官方矢量/高清图标（如 `public/content/feishu-icon.svg`、`public/content/2byteasr-icon.png`）融入封面设计，而不是凭空画泛化意象。
- **国风配色类特例**：如 `elx-cncolor` 可保留宣纸底色 + 真实 HEX 动态色卡扇面作为外层封面，直观传达核心功能。

## 3. 新增或删除文章的联动检查清单

- **新增实战指南**：在 `content/<slug>.mdx` 建文件 → `public/content/` 落地浅色封面与 SVG 配图 → 在 `src/components/content-card.tsx` 的 `guideCoverLabels` 登记封面大字与色系。
- **新增 Elx-Skill**：在 `src/site/skills.ts` 登记元数据 → `content/skills/<slug>.mdx` 撰写多级长文 → 在 `src/components/skill-poster.tsx` 配置独立浅色封面与文内 `SkillWorkflowDemo`。
- **删除旧文章**：同步清理 `public/content/` 中不再使用的配图，并检查 `src/site/skills.ts` 的 `relatedPost` 是否存在失效引用。
- **更新模型推荐**：同步修改 `src/site/models.ts` 的 `modelRecommendations` 与右侧栏 `sidebarWorkflowHighlights`。
- **发版前验证**：必须执行 `corepack pnpm format && corepack pnpm check`，确认 0 error、全部测试通过且静态导出 `out/` 完整。
