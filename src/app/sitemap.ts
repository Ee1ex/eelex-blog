import type { MetadataRoute } from "next";

import { getAllContent } from "../content/repository";
import { toAbsoluteUrl } from "../site/seo";
import { allSkills } from "../site/skills";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: toAbsoluteUrl("/").href },
    { url: toAbsoluteUrl("/su-craft").href },
    { url: toAbsoluteUrl("/skills").href },
    { url: toAbsoluteUrl("/guides").href },
    { url: toAbsoluteUrl("/models").href },
    { url: toAbsoluteUrl("/about").href },
    { url: toAbsoluteUrl("/archive").href },
    ...allSkills.map((skill) => ({
      url: toAbsoluteUrl(`/skills/${skill.slug}`).href,
    })),
    ...getAllContent().map((item) => ({
      url: toAbsoluteUrl(`/content/${item.slug}`).href,
      lastModified: item.publishedAt,
    })),
  ];
}
