import { configDefaults, defineConfig } from "vitest/config";

function vitestMdxPlugin() {
  return {
    name: "eelex-vitest-mdx",
    transform(code: string, id: string) {
      if (!id.endsWith(".mdx")) return null;
      const body = code.replace(/^---[\s\S]*?---\s*/, "");
      return {
        code: `import { jsx } from "react/jsx-runtime";
export default function MdxTestStub() {
  return jsx("div", { "data-mdx-rendered": "true", children: ${JSON.stringify(body)} });
}`,
        map: null,
      };
    },
  };
}

export default defineConfig({
  plugins: [vitestMdxPlugin()],
  oxc: {
    jsx: {
      runtime: "automatic",
    },
  },
  test: {
    environment: "node",
    exclude: [...configDefaults.exclude, ".worktrees/**"],
  },
});
