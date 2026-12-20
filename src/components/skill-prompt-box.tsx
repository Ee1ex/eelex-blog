"use client";

import { useState } from "react";

import { CopyButton } from "./copy-button";

export function SkillPromptBox({
  label = "PROMPT · 第一条调用指令",
  content,
}: {
  label?: string;
  content: string;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="mt-4 overflow-hidden rounded-[12px] border border-border bg-surface-alt">
      <div className="eelex-num flex items-center justify-between gap-2 border-b border-border px-3.5 py-2.5 text-xs text-graphite">
        <span>{label}</span>
        <div className="flex items-center gap-2">
          <button
            aria-expanded={!collapsed}
            className="eelex-outline-button min-h-7 px-2.5 py-1 text-xs"
            onClick={() => setCollapsed((current) => !current)}
            type="button"
          >
            {collapsed ? "展开" : "折叠"}
          </button>
          <CopyButton
            className="eelex-outline-button min-h-7 px-2.5 py-1 text-xs"
            label="复制"
            value={content}
          />
        </div>
      </div>
      <div
        className="grid transition-[grid-template-rows,opacity] duration-200 ease-out"
        style={{
          gridTemplateRows: collapsed ? "0fr" : "1fr",
          opacity: collapsed ? 0 : 1,
        }}
      >
        <div className="overflow-hidden">
          <pre className="eelex-num m-0 p-3.5 text-[13px] leading-relaxed whitespace-pre-wrap text-ink">
            {content}
          </pre>
        </div>
      </div>
    </div>
  );
}
