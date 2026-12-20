import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AmbientWaves } from "../components/ambient-waves";
import { BannerWallpaper } from "../components/banner-wallpaper";
import { DiscoverySurvey } from "../components/discovery-survey";
import { RouteScrollReset } from "../components/route-scroll-reset";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { getAllContent } from "../content/repository";
import { defaultDescription, siteName, siteUrl } from "../site/seo";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteName,
  description: defaultDescription,
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const items = getAllContent();

  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('eelex-theme')||'system';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';document.documentElement.dataset.theme=d;document.documentElement.dataset.themePreference=t;var w=localStorage.getItem('eelex-wallpaper');document.documentElement.dataset.wallpaper=(w==='banner'||w==='solid'||w==='waves')?w:'waves'}catch(e){}",
          }}
        />
      </head>
      <body>
        <RouteScrollReset />
        <AmbientWaves />
        <BannerWallpaper />
        <SiteHeader items={items} />
        {children}
        <DiscoverySurvey />
        <SiteFooter />
      </body>
    </html>
  );
}
