export type ModelRecommendation = {
  idx: string;
  scene: string;
  recommended: string;
  note: string;
};

export const modelRecommendations: readonly ModelRecommendation[] = [
  {
    idx: "01",
    scene: "主 Agent 需求拆解与方案规划",
    recommended: "Antigravity + Gemini Neon High",
    note: "负责需求对齐、边界追问、架构规划与长上下文梳理；复杂改动先定结构、约束与非目标，再交由工程链路落地。",
  },
  {
    idx: "02",
    scene: "工程实现与多文件改造",
    recommended: "Gemini Helium / Codex + gpt sol",
    note: "配合 elx-level 四级流程控制写入范围和验证门禁，把类型检查、测试与构建交给确定性命令。",
  },
  {
    idx: "03",
    scene: "前端界面打磨与动效检查",
    recommended: "Gemini + oil-ui / oil-motion-effect",
    note: "结合真实浏览器截图与逐帧动效体检发现对比度、换行与过渡手感问题。",
  },
  {
    idx: "04",
    scene: "资料收集与音视频工作流",
    recommended: "DeepSeek / 本地 2ByteASR + 飞书",
    note: "高频整理长文与游戏实况字幕，强调出处可追溯与低成本本地交付。",
  },
];

export const sidebarWorkflowHighlights = [
  { scene: "01 / 需求拆解与架构", stack: "Antigravity + Gemini Neon High" },
  { scene: "02 / 批量实现与重构", stack: "Gemini Helium / Codex + gpt sol" },
  { scene: "03 / 知识归档与检索", stack: "飞书 + elx-magic-study" },
] as const;
