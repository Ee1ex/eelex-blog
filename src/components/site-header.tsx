"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import type { ContentListItem } from "../content/repository";
import { BrandLogo } from "./brand-logo";
import { CommandPalette } from "./command-palette";
import { DisplaySettings } from "./display-settings";
import { NavIcon } from "./nav-icon";

type OpenMenu = "display" | "mobile" | null;

const navLinks = [
  { href: "/", label: "首页", match: (path: string) => path === "/" },
  {
    href: "/su-craft",
    label: "SU-CRAFT",
    match: (path: string) => path.startsWith("/su-craft"),
  },
  {
    href: "/skills",
    label: "Elx-Skill",
    match: (path: string) => path.startsWith("/skills"),
  },
  {
    href: "/guides",
    label: "实战指南",
    match: (path: string) =>
      path.startsWith("/guides") || path.startsWith("/content"),
  },
  {
    href: "/models",
    label: "模型推荐",
    match: (path: string) => path.startsWith("/models"),
  },
  {
    href: "/about",
    label: "关于我",
    match: (path: string) => path.startsWith("/about"),
  },
] as const;

export function SiteHeader({ items }: { items: readonly ContentListItem[] }) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLSpanElement>(null);
  const cmdTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  const syncSlider = useCallback((instant: boolean) => {
    const nav = navRef.current;
    const slider = sliderRef.current;
    if (!nav || !slider) return;
    const active = nav.querySelector<HTMLElement>('[data-active="true"]');
    if (!active) {
      slider.style.opacity = "0";
      return;
    }
    if (instant) slider.style.transition = "none";
    slider.style.opacity = "1";
    slider.style.width = `${active.offsetWidth}px`;
    slider.style.transform = `translateX(${active.offsetLeft}px)`;
    if (instant) {
      slider.getBoundingClientRect();
      slider.style.transition = "";
    }
  }, []);

  useEffect(() => {
    syncSlider(false);
  }, [pathname, syncSlider]);

  useEffect(() => {
    syncSlider(true);
    const onResize = () => syncSlider(true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [syncSlider]);

  useEffect(() => {
    function closeFromOutside(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    function handleKeydown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpenMenu(null);
        setCommandOpen((current) => !current);
        return;
      }
      if (event.key === "Escape" && openMenu) {
        event.preventDefault();
        const wasMobile = openMenu === "mobile";
        setOpenMenu(null);
        if (wasMobile) mobileTriggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeFromOutside);
    document.addEventListener("keydown", handleKeydown);

    return () => {
      document.removeEventListener("pointerdown", closeFromOutside);
      document.removeEventListener("keydown", handleKeydown);
    };
  }, [openMenu]);

  function toggleMenu(menu: Exclude<OpenMenu, null>) {
    setOpenMenu((current) => (current === menu ? null : menu));
  }

  return (
    <header className="eelex-site-header pt-3">
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-control focus:bg-paper focus:px-4 focus:py-3 focus:text-ink"
        href="#main-content"
      >
        跳到主要内容
      </a>
      <div
        className="relative mx-auto max-w-[var(--eelex-width-wide)] px-[var(--eelex-space-page-inline)]"
        ref={headerRef}
      >
        <div className="eelex-site-nav flex items-center justify-between gap-2 rounded-panel bg-paper/92 px-3 py-2.5 shadow-[var(--eelex-shadow-panel)] backdrop-blur sm:px-4 md:grid md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-4">
          <Link
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold tracking-[-0.025em] whitespace-nowrap text-ink"
            href="/"
          >
            <BrandLogo />
            <span>Eelex Blog</span>
          </Link>

          <nav
            aria-label="主导航"
            className="eelex-nav-list hidden items-center justify-center gap-1 md:flex"
            ref={navRef}
          >
            <span
              aria-hidden="true"
              className="eelex-nav-slider"
              ref={sliderRef}
            />
            {navLinks.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className="eelex-nav-link"
                  data-active={active ? "true" : "false"}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2">
            <button
              aria-label="打开全站搜索"
              className="eelex-icon-button px-2.5 sm:px-3"
              onClick={() => {
                setOpenMenu(null);
                setCommandOpen(true);
              }}
              ref={cmdTriggerRef}
              type="button"
            >
              <NavIcon name="search" />
              <span className="hidden sm:inline">搜索</span>
              <span className="eelex-num hidden rounded border border-border bg-paper px-1.5 py-0.5 text-[11px] text-muted sm:inline">
                ⌘K
              </span>
            </button>

            <DisplaySettings
              onToggle={() => toggleMenu("display")}
              open={openMenu === "display"}
            />

            <div
              className="eelex-mobile-menu md:hidden"
              data-menu-surface
              data-open={openMenu === "mobile"}
            >
              <button
                aria-controls="mobile-navigation"
                aria-expanded={openMenu === "mobile"}
                aria-label="打开菜单"
                className="eelex-icon-button"
                onClick={() => toggleMenu("mobile")}
                ref={mobileTriggerRef}
                type="button"
              >
                <NavIcon name="menu" />
                <span>菜单</span>
              </button>
            </div>
          </div>
        </div>

        <nav
          aria-label="移动端导航"
          className="eelex-mobile-drawer"
          data-open={openMenu === "mobile" ? "true" : "false"}
          id="mobile-navigation"
        >
          {navLinks.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={`rounded-[10px] px-3 py-2 text-center text-sm font-medium transition-colors ${active ? "bg-accent text-paper dark:text-canvas" : "bg-surface-alt text-ink hover:bg-canvas"}`}
                href={item.href}
                key={item.href}
                onClick={() => setOpenMenu(null)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <CommandPalette
        items={items}
        onClose={() => {
          setCommandOpen(false);
          cmdTriggerRef.current?.focus();
        }}
        open={commandOpen}
      />
    </header>
  );
}
