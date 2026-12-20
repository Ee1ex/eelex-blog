"use client";

import { useEffect, useRef } from "react";

/**
 * Seamless multi-layer ambient SVG wave background.
 * Uses GPU-composited requestAnimationFrame transforms while `data-wallpaper="waves"` is active,
 * ensuring smooth visible motion even on Windows systems where `MinAnimate=0` forces
 * CSS `prefers-reduced-motion: reduce` for window animations. Users can switch to `solid`
 * or `banner` in Display Settings at any time to stop the waves immediately.
 */
export function AmbientWaves() {
  const topSlowRef = useRef<HTMLDivElement>(null);
  const topMidRef = useRef<HTMLDivElement>(null);
  const bottomSlowRef = useRef<HTMLDivElement>(null);
  const bottomGentleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let lastTime = 0;
    let p1 = 0;
    let p2 = 25;
    let p3 = 12;
    let p4 = 0;

    function isWavesEnabled() {
      const mode = document.documentElement.dataset.wallpaper;
      return !mode || mode === "waves";
    }

    function step(now: number) {
      if (!isWavesEnabled() || document.hidden) {
        rafId = 0;
        lastTime = 0;
        return;
      }

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      // % of full 200% track width per second (cycles seamlessly at 50%)
      p1 = (p1 + dt * 2.4) % 50;
      p2 = (p2 - dt * 3.2 + 50) % 50;
      p3 = (p3 + dt * 2.1) % 50;
      p4 = (p4 + dt * 3.8) % 50;

      if (topSlowRef.current) {
        topSlowRef.current.style.transform = `translate3d(-${p1.toFixed(3)}%, 0, 0)`;
      }
      if (topMidRef.current) {
        topMidRef.current.style.transform = `translate3d(-${p2.toFixed(3)}%, 0, 0)`;
      }
      if (bottomSlowRef.current) {
        bottomSlowRef.current.style.transform = `translate3d(-${p3.toFixed(3)}%, 0, 0)`;
      }
      if (bottomGentleRef.current) {
        bottomGentleRef.current.style.transform = `translate3d(-${p4.toFixed(3)}%, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(step);
    }

    function sync() {
      if (isWavesEnabled() && !document.hidden) {
        if (!rafId) {
          lastTime = 0;
          rafId = window.requestAnimationFrame(step);
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-wallpaper"],
    });
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="eelex-ambient-waves">
      <div className="eelex-wave-band eelex-wave-band-top">
        <div className="eelex-wave-track" ref={topSlowRef}>
          <svg preserveAspectRatio="none" viewBox="0 0 1440 320">
            <path
              d="M0,0 L1440,0 L1440,160 C1260,245 1080,85 900,160 C720,235 540,85 360,160 C180,235 90,115 0,160 Z"
              fill="var(--eelex-wave-1)"
            />
          </svg>
          <svg preserveAspectRatio="none" viewBox="0 0 1440 320">
            <path
              d="M0,0 L1440,0 L1440,160 C1260,245 1080,85 900,160 C720,235 540,85 360,160 C180,235 90,115 0,160 Z"
              fill="var(--eelex-wave-1)"
            />
          </svg>
        </div>
        <div className="eelex-wave-track" ref={topMidRef}>
          <svg preserveAspectRatio="none" viewBox="0 0 1440 320">
            <path
              d="M0,0 L1440,0 L1440,120 C1200,45 960,205 720,120 C480,35 240,205 0,120 Z"
              fill="var(--eelex-wave-2)"
            />
          </svg>
          <svg preserveAspectRatio="none" viewBox="0 0 1440 320">
            <path
              d="M0,0 L1440,0 L1440,120 C1200,45 960,205 720,120 C480,35 240,205 0,120 Z"
              fill="var(--eelex-wave-2)"
            />
          </svg>
        </div>
      </div>

      <div className="eelex-wave-band eelex-wave-band-bottom">
        <div className="eelex-wave-track" ref={bottomSlowRef}>
          <svg preserveAspectRatio="none" viewBox="0 0 1440 240">
            <path
              d="M0,240 L1440,240 L1440,120 C1260,48 1080,188 900,120 C720,52 540,188 360,120 C180,52 90,152 0,120 Z"
              fill="var(--eelex-wave-2)"
            />
          </svg>
          <svg preserveAspectRatio="none" viewBox="0 0 1440 240">
            <path
              d="M0,240 L1440,240 L1440,120 C1260,48 1080,188 900,120 C720,52 540,188 360,120 C180,52 90,152 0,120 Z"
              fill="var(--eelex-wave-2)"
            />
          </svg>
        </div>
        <div className="eelex-wave-track" ref={bottomGentleRef}>
          <svg preserveAspectRatio="none" viewBox="0 0 1440 240">
            <path
              d="M0,240 L1440,240 L1440,152 C1200,88 960,206 720,152 C480,96 240,210 0,152 Z"
              fill="var(--eelex-wave-3)"
            />
          </svg>
          <svg preserveAspectRatio="none" viewBox="0 0 1440 240">
            <path
              d="M0,240 L1440,240 L1440,152 C1200,88 960,206 720,152 C480,96 240,210 0,152 Z"
              fill="var(--eelex-color-wave-3, var(--eelex-wave-3))"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
