import { describe, expect, it } from "vitest";
import {
  documentationPages,
  getDocumentationPage,
} from "../../src/documentation-content";
import { ecosystemProjects, ecosystemPackages } from "../../src/ecosystem";

// Reviewed against the public GitHub organization listing, not workspace files.
const repositories = {
  framework: [
    "koppajs-core",
    "koppajs-vite-plugin",
    "koppajs-router",
    "koppajs-ui5",
  ],
  "developer-tools": [
    "create-koppajs",
    "koppajs-kpa-check",
    "koppajs-vscode-extension",
    "koppajs-language-core",
    "koppajs-language-server",
  ],
  "supporting-projects": ["koppajs-website", "koppajs-documentation"],
};

describe("public ecosystem", () => {
  it("classifies each public repository once and projects only framework packages", () => {
    expect(new Set(ecosystemProjects.map((p) => p.key)).size).toBe(
      ecosystemProjects.length,
    );
    for (const [category, names] of Object.entries(repositories)) {
      expect(
        ecosystemProjects
          .filter((p) => p.category === category)
          .map((p) => p.repository),
      ).toEqual(names.map((name) => `https://github.com/koppajs/${name}`));
    }
    expect(ecosystemPackages.map((item) => item.name)).toEqual(
      repositories.framework.map((name) => `@koppajs/${name}`),
    );
    for (const item of ecosystemPackages) {
      expect(getDocumentationPage(item.docsPath)).toBeDefined();
      expect(item.installCommand).toBe(
        `pnpm add ${item.usage === "build" ? "-D " : ""}${item.name}`,
      );
    }
    for (const item of ecosystemProjects.filter(
      (p) => p.category === "supporting-projects",
    )) {
      expect(item).not.toHaveProperty("packageName");
      expect(item).not.toHaveProperty("installCommand");
    }
  });

  it("keeps article links, anchors and project mentions inside the public catalog", () => {
    const allowed = Object.values(repositories).flat();
    for (const page of documentationPages) {
      const content = JSON.stringify(page);
      for (const [name] of content.matchAll(
        /\b(?:create-koppajs|koppajs-[a-z0-9-]+)\b(?!\.png\b)/g,
      )) {
        expect(allowed, page.path).toContain(name);
      }
      for (const [, path] of page.bodyHtml.matchAll(/data-doc-path="([^"]+)"/g))
        expect(getDocumentationPage(path), page.path).toBeDefined();
      for (const section of page.toc)
        expect(page.bodyHtml).toContain(`id="${section.id}"`);
      for (const action of page.actions)
        expect(getDocumentationPage(action.path)).toBeDefined();
      if (page.path !== "/packages")
        for (const repo of repositories["supporting-projects"])
          expect(content).not.toContain(repo);
    }
  });
});
