import { existsSync, readFileSync } from "node:fs";
import { join, resolve, sep } from "node:path";

import GithubSlugger from "github-slugger";

import type { TableOfContentsItem } from "../content/repository";
import { ContentValidationError } from "../content/schema";

export type SkillDocMeta = {
  source: string;
  wordCount: number;
  readingMinutes: number;
  tableOfContents: readonly TableOfContentsItem[];
};

function countReadableWords(source: string) {
  const plainText = source
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#>*_`\-[\]()]/g, " ");

  return plainText.match(/[\p{Script=Han}]|[A-Za-z0-9]+/gu)?.length ?? 0;
}

function stripFencedCodeBlocks(source: string) {
  return source.replace(/```[\s\S]*?```/g, "");
}

function extractToc(source: string): readonly TableOfContentsItem[] {
  const slugger = new GithubSlugger();
  const headings = stripFencedCodeBlocks(source).matchAll(
    /^(##|###)\s+(.+?)\s*#*\s*$/gm,
  );

  return Array.from(headings, ([, marker, rawText]) => {
    const text = rawText.trim();
    return {
      depth: marker.length as 2 | 3,
      id: slugger.slug(text),
      text,
    };
  });
}

function validateSkillDoc(source: string, filePath: string) {
  const proseOnly = stripFencedCodeBlocks(source);

  if (/^#\s+/m.test(proseOnly)) {
    throw new ContentValidationError(filePath, "Skill 正文不能包含 h1");
  }

  if (/^(?:import|export)\s/m.test(proseOnly)) {
    throw new ContentValidationError(
      filePath,
      "Skill 正文不能包含 MDX 模块语法",
    );
  }

  const contentDirectory = resolve(process.cwd(), "public", "content");
  const images = proseOnly.matchAll(/!\[([^\]]*)\]\(([^)\s]+)\)/g);

  for (const [, rawAlt, rawSource] of images) {
    const alt = rawAlt.trim();
    const imageSource = rawSource.trim();

    if (!alt) {
      throw new ContentValidationError(
        filePath,
        "Skill 正文图片必须提供替代文本",
      );
    }

    if (!imageSource.startsWith("/content/")) {
      throw new ContentValidationError(
        filePath,
        "Skill 正文图片必须使用 /content/ 本地资源",
      );
    }

    const imagePath = resolve(process.cwd(), "public", `.${imageSource}`);
    if (
      !imagePath.startsWith(`${contentDirectory}${sep}`) ||
      !existsSync(imagePath)
    ) {
      throw new ContentValidationError(
        filePath,
        `Skill 正文图片资源不存在：${imageSource}`,
      );
    }
  }
}

export function getSkillDocBySlug(slug: string): SkillDocMeta {
  const filePath = join(process.cwd(), "content", "skills", `${slug}.mdx`);
  const source = readFileSync(filePath, "utf8");
  validateSkillDoc(source, filePath);

  const wordCount = countReadableWords(source);
  return {
    source,
    wordCount,
    readingMinutes: Math.max(1, Math.ceil(wordCount / 300)),
    tableOfContents: extractToc(source),
  };
}
