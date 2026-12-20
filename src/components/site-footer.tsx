"use client";

import Link from "next/link";

import { publicProfile } from "../site/profile";
import { triggerOpenSurvey } from "./discovery-survey";

export function SiteFooter() {
  return (
    <footer className="eelex-site-footer px-[var(--eelex-space-page-inline)] pt-10 pb-12">
      <div className="mx-auto flex max-w-[var(--eelex-width-wide)] flex-col gap-3 border-t border-border pt-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-medium text-ink">Eelex Blog</span>
          <span className="eelex-num text-xs">{publicProfile.email}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <button
            className="text-xs underline underline-offset-4 hover:text-ink"
            onClick={triggerOpenSurvey}
            type="button"
          >
            打开小采访
          </button>
          <Link className="hover:text-ink" href="/archive">
            内容归档
          </Link>
          {publicProfile.contacts.map((contact) => (
            <a
              className="hover:text-ink"
              href={contact.href}
              key={contact.href}
              rel={contact.external ? "noreferrer" : undefined}
              target={contact.external ? "_blank" : undefined}
            >
              {contact.label}
            </a>
          ))}
          <a className="hover:text-ink" href="/rss.xml">
            RSS
          </a>
          <a className="hover:text-ink" href="/sitemap.xml">
            Sitemap
          </a>
          <span>© 2026 Eelex Blog</span>
        </div>
      </div>
    </footer>
  );
}
