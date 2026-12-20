"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { publicProfile } from "../site/profile";

const SURVEY_STORAGE_KEY = "eelex-discovery-survey-v1";
export const OPEN_SURVEY_EVENT = "eelex:open-survey";

const surveySources = [
  { id: "bilibili", label: "B 站" },
  { id: "douyin", label: "抖音" },
  { id: "xiaohongshu", label: "小红书" },
  { id: "wechat", label: "微信视频号 / 公众号" },
  { id: "youtube", label: "YouTube" },
  { id: "x", label: "X (Twitter)" },
  { id: "github", label: "GitHub" },
  { id: "ai", label: "AI 推荐（ChatGPT / DeepSeek 等）" },
  { id: "friend", label: "搜索 / 朋友推荐" },
  { id: "other", label: "其他" },
] as const;

export function triggerOpenSurvey() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_SURVEY_EVENT));
  }
}

export function DiscoverySurvey() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    const isDesktop = window.matchMedia("(min-width: 52rem)").matches;

    if (isDesktop) {
      try {
        if (!localStorage.getItem(SURVEY_STORAGE_KEY)) {
          timer = window.setTimeout(() => setOpen(true), 800);
        }
      } catch {
        timer = window.setTimeout(() => setOpen(true), 800);
      }
    }

    function handleReopen() {
      setPicked(null);
      try {
        localStorage.removeItem(SURVEY_STORAGE_KEY);
      } catch {
        // Ignore storage errors in private mode.
      }
      setOpen(true);
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener(OPEN_SURVEY_EVENT, handleReopen);
    document.addEventListener("keydown", handleEscape);

    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener(OPEN_SURVEY_EVENT, handleReopen);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeSurvey() {
    setOpen(false);
    try {
      localStorage.setItem(SURVEY_STORAGE_KEY, "closed");
    } catch {
      // Ignore storage errors.
    }
  }

  function chooseSource(label: string) {
    setPicked(label);
    try {
      localStorage.setItem(SURVEY_STORAGE_KEY, label);
    } catch {
      // Ignore storage errors.
    }
    window.setTimeout(() => setOpen(false), 2100);
  }

  return (
    <aside
      aria-label="来源小采访"
      className="eelex-survey-card"
      data-open={open ? "true" : "false"}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Image
            alt={publicProfile.avatar.alt}
            className="h-7 w-7 rounded-full border border-border object-cover"
            height={28}
            src={publicProfile.avatar.src}
            width={28}
          />
          <h2 className="text-sm font-semibold tracking-[-0.01em] text-ink">
            你是怎么发现 Eelex Blog 的？
          </h2>
        </div>
        <button
          aria-label="关闭小采访"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-base text-muted hover:bg-surface-alt hover:text-ink"
          onClick={closeSurvey}
          type="button"
        >
          ×
        </button>
      </div>

      {picked ? (
        <p className="py-2 text-sm leading-6 text-graphite">
          感谢反馈！已记下你来自 <strong className="text-ink">{picked}</strong>
          ，很高兴在这里遇见你。
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {surveySources.map((source) => (
            <button
              className="eelex-survey-pill"
              key={source.id}
              onClick={() => chooseSource(source.label)}
              type="button"
            >
              {source.label}
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}
