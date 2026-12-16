export type EcosystemCategory =
  | "framework"
  | "developer-tools"
  | "supporting-projects";

type Project = {
  readonly key: string;
  readonly name: string;
  readonly repository: `https://github.com/koppajs/${string}`;
  readonly role: string;
  readonly summary: string;
};

type FrameworkPackage = Project & {
  readonly category: "framework";
  readonly usage: "runtime" | "build" | "optional";
  readonly packageName: string;
  readonly installCommand: string;
  readonly docsPath: string;
  readonly responsibilities: readonly string[];
};

export type EcosystemProject =
  | FrameworkPackage
  | (Project & {
      readonly category: "developer-tools";
      readonly usage: "workflow" | "infrastructure";
      readonly packageName?: string;
    })
  | (Project & {
      readonly category: "supporting-projects";
      readonly usage: "resource";
    });

export const ecosystemProjects = [
  {
    key: "core",
    name: "Core",
    category: "framework",
    usage: "runtime",
    role: "Browser runtime",
    repository: "https://github.com/koppajs/koppajs-core",
    packageName: "@koppajs/koppajs-core",
    installCommand: "pnpm add @koppajs/koppajs-core",
    docsPath: "/api",
    summary:
      "Registers components and updates the DOM when their state changes.",
    responsibilities: [
      "Component registration",
      "Event binding",
      "Lifecycle hooks",
    ],
  },
  {
    key: "vite-plugin",
    name: "Vite Plugin",
    category: "framework",
    usage: "build",
    role: "Build integration",
    repository: "https://github.com/koppajs/koppajs-vite-plugin",
    packageName: "@koppajs/koppajs-vite-plugin",
    installCommand: "pnpm add -D @koppajs/koppajs-vite-plugin",
    docsPath: "/tooling",
    summary:
      "Turns .kpa files into JavaScript modules you can import in a Vite app.",
    responsibilities: [
      "Template extraction",
      "Script and style transformation",
    ],
  },
  {
    key: "router",
    name: "Router",
    category: "framework",
    usage: "optional",
    role: "Optional navigation",
    repository: "https://github.com/koppajs/koppajs-router",
    packageName: "@koppajs/koppajs-router",
    installCommand: "pnpm add @koppajs/koppajs-router",
    docsPath: "/routing",
    summary:
      "Gives each view a URL and renders the matching page in your outlet.",
    responsibilities: [
      "Route matching",
      "Browser history",
      "Active links and redirects",
    ],
  },
  {
    key: "ui5",
    name: "UI5 Adapter",
    category: "framework",
    usage: "optional",
    role: "Optional adapter",
    repository: "https://github.com/koppajs/koppajs-ui5",
    packageName: "@koppajs/koppajs-ui5",
    installCommand: "pnpm add @koppajs/koppajs-ui5",
    docsPath: "/examples",
    summary:
      "Loads UI5 Web Components and connects their custom events to your methods.",
    responsibilities: [
      "UI5 package loading",
      "Theme and language settings",
      "Event bridging",
    ],
  },
  {
    key: "create-koppajs",
    name: "create-koppajs",
    category: "developer-tools",
    usage: "workflow",
    role: "Project generator",
    repository: "https://github.com/koppajs/create-koppajs",
    packageName: "create-koppajs",
    summary: "Create a project from the Minimal or Router starter.",
  },
  {
    key: "kpa-check",
    name: "kpa-check",
    category: "developer-tools",
    usage: "workflow",
    role: "Diagnostics",
    repository: "https://github.com/koppajs/koppajs-kpa-check",
    packageName: "@koppajs/koppajs-kpa-check",
    summary:
      "Check .kpa files from your terminal or in continuous integration.",
  },
  {
    key: "vscode-extension",
    name: "VS Code Extension",
    category: "developer-tools",
    usage: "workflow",
    role: "Editor support",
    repository: "https://github.com/koppajs/koppajs-vscode-extension",
    summary:
      "Get syntax highlighting, completions and diagnostics as you edit .kpa files.",
  },
  {
    key: "language-core",
    name: "Language Core",
    category: "developer-tools",
    usage: "infrastructure",
    role: "Language analysis",
    repository: "https://github.com/koppajs/koppajs-language-core",
    packageName: "@koppajs/koppajs-language-core",
    summary:
      "Reuse the same .kpa analysis as the CLI and editor tools in your own tooling.",
  },
  {
    key: "language-server",
    name: "Language Server",
    category: "developer-tools",
    usage: "infrastructure",
    role: "Editor integration",
    repository: "https://github.com/koppajs/koppajs-language-server",
    packageName: "@koppajs/koppajs-language-server",
    summary:
      "Connect an editor to Language Core through the Language Server Protocol.",
  },
  {
    key: "website",
    name: "Website",
    category: "supporting-projects",
    usage: "resource",
    role: "Getting started",
    repository: "https://github.com/koppajs/koppajs-website",
    summary: "Try the live counter and compare the starter projects.",
  },
  {
    key: "documentation",
    name: "Documentation",
    category: "supporting-projects",
    usage: "resource",
    role: "Guides and reference",
    repository: "https://github.com/koppajs/koppajs-documentation",
    summary:
      "Follow a guide, look up an API or suggest a correction to an example.",
  },
] as const satisfies readonly EcosystemProject[];

// Keep the package entry point and field names used by existing hosts.
export const ecosystemPackages = ecosystemProjects
  .filter((project) => project.category === "framework")
  .map(({ packageName, repository, ...project }) => ({
    ...project,
    name: packageName,
    href: repository,
  }));

export type EcosystemPackage = (typeof ecosystemPackages)[number];
