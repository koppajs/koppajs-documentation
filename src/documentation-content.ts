import {
  ecosystemPackages,
  ecosystemProjects,
  type EcosystemProject,
} from "./ecosystem";

export type DocumentationAction = {
  readonly label: string;
  readonly path: string;
  readonly variant?: "primary" | "secondary";
};

export type DocumentationTocItem = {
  readonly id: string;
  readonly label: string;
};

export type DocumentationPageDefinition = {
  readonly path: string;
  readonly name: string;
  readonly label: string;
  readonly description: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly lead: string;
  readonly actions?: readonly DocumentationAction[];
  readonly toc: readonly DocumentationTocItem[];
  readonly bodyHtml: string;
  readonly navOrder: number;
  readonly parentPath?: string;
};

const escapeHtml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const join = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join("\n");

const ic = (value: string): string =>
  `<code class="koppa-inline-code">${escapeHtml(value)}</code>`;

const docLink = (path: string, label: string): string =>
  `<a class="koppa-link" data-doc-path="${path}">${label}</a>`;

const section = (
  id: string,
  eyebrow: string,
  title: string,
  lead: string,
  content: string,
): string => `
  <section id="${id}" class="docs-section koppa-stack">
    <div class="docs-section__heading koppa-stack">
      <p class="koppa-eyebrow">${eyebrow}</p>
      <h2 class="docs-section__title">${title}</h2>
      <p class="koppa-text-muted docs-section__lead">${lead}</p>
    </div>
    ${content}
  </section>
`;

const card = (
  title: string,
  body: string,
  eyebrow?: string,
  footer?: string,
): string => `
  <article class="koppa-card koppa-card--quiet">
    ${eyebrow ? `<p class="koppa-eyebrow">${eyebrow}</p>` : ""}
    <h3>${title}</h3>
    <p class="koppa-text-muted">${body}</p>
    ${footer ? `<div>${footer}</div>` : ""}
  </article>
`;

const cardGrid = (columns: 2 | 3 | 4, ...items: string[]): string => `
  <div class="koppa-grid koppa-grid--${columns}">
    ${items.join("\n")}
  </div>
`;

const list = (items: readonly string[], ordered = false): string => {
  const tag = ordered ? "ol" : "ul";

  return `
    <${tag} class="koppa-list koppa-text-muted">
      ${items.map((item) => `<li>${item}</li>`).join("\n")}
    </${tag}>
  `;
};

const table = (
  headers: readonly string[],
  rows: readonly (readonly string[])[],
): string => `
  <div class="koppa-table-wrap">
    <table class="koppa-table">
      <thead>
        <tr>
          ${headers.map((header) => `<th>${header}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (row) => `
              <tr>
                ${row.map((cell) => `<td>${cell}</td>`).join("")}
              </tr>
            `,
          )
          .join("\n")}
      </tbody>
    </table>
  </div>
`;

const codeBlock = (label: string, language: string, source: string): string => `
  <div class="koppa-code-block" data-language="${language}">
    <div class="koppa-code-block__header">
      <span class="koppa-code-block__label">${label}</span>
      <button type="button" class="koppa-copy-button" data-copy-state="idle">Copy</button>
    </div>
    <pre><code>${escapeHtml(source)}</code></pre>
  </div>
`;

const callout = (title: string, body: string, muted = false): string => `
  <aside class="koppa-callout ${muted ? "koppa-callout--muted" : ""}">
    <h3>${title}</h3>
    <p>${body}</p>
  </aside>
`;

const repositoryLink = (project: EcosystemProject): string =>
  `<a class="koppa-link" href="${project.repository}">${project.name} on GitHub</a>`;

const framework = ecosystemProjects.filter(
  (item) => item.category === "framework",
);
const developerTools = ecosystemProjects.filter(
  (item) => item.category === "developer-tools",
);
const resources = ecosystemProjects.filter(
  (item) => item.category === "supporting-projects",
);

const packagesTableRows = ecosystemPackages.map((item) => [
  ic(item.name),
  item.role,
  item.summary,
  item.responsibilities.join("<br />"),
]);

export const documentationPages = [
  {
    path: "/overview",
    name: "documentation-overview",
    label: "Overview",
    description:
      "Build a KoppaJS app, follow a component from source to the DOM and choose packages for routing or UI5 Web Components.",
    eyebrow: "KoppaJS Documentation",
    headline: "Understand how KoppaJS works before you wire an app.",
    lead: "A KoppaJS component is a custom element. Start with a counter, follow a click from its template to a state change, then see how Core updates the DOM.",
    actions: [
      {
        label: "Open Getting Started",
        path: "/getting-started",
        variant: "primary",
      },
      { label: "Read Core Concepts", path: "/core-concepts" },
    ],
    toc: [
      { id: "how-to-read", label: "How to read the docs" },
      { id: "system-map", label: "System map" },
      { id: "learning-paths", label: "Learning paths" },
    ],
    navOrder: 10,
    bodyHtml: join(
      section(
        "how-to-read",
        "Read With Intent",
        "What are you building?",
        "Choose a starter for a new app, or add a single component to an existing Vite project.",
        join(
          cardGrid(
            3,
            card(
              "Start with structure",
              `Follow ${docLink("/getting-started", "Getting Started")} to run your first app and find its entry point.`,
              "Path 1",
            ),
            card(
              "Understand the model",
              `Read ${docLink("/core-concepts", "Core Concepts")} to understand how ${ic(".kpa")} components, reactivity, props, slots, and lifecycle work together.`,
              "Path 2",
            ),
            card(
              "Look up an API",
              `Use ${docLink("/api", "API")} and ${docLink("/routing", "Routing")} when you need exact contracts rather than orientation.`,
              "Path 3",
            ),
          ),
          callout(
            "Already using Vite?",
            `Follow ${docLink("/getting-started/manual-setup", "Manual Setup")} to register one element without replacing your existing app.`,
            true,
          ),
        ),
      ),
      section(
        "system-map",
        "System Map",
        "Which packages build and run the app?",
        `Both starters use Core and the Vite plugin. Router and the UI5 adapter are independent options. See ${docLink("/packages", "Packages")} for installation commands, developer tools and supporting projects.`,
        join(
          table(
            ["Package", "Role", "Why it exists", "Owns"],
            packagesTableRows,
          ),
          codeBlock(
            "Minimal bootstrap",
            "ts",
            [
              'import { Core } from "@koppajs/koppajs-core";',
              "",
              'import appView from "./app-view.kpa";',
              'import counterComponent from "./counter-component.kpa";',
              "",
              'Core.take(appView, "app-view");',
              'Core.take(counterComponent, "counter-component");',
              "Core();",
            ].join("\n"),
          ),
        ),
      ),
      section(
        "learning-paths",
        "Learning Paths",
        "Choose the path that matches your immediate task.",
        "Try a running example first, inspect how it works or give a second view its own URL.",
        cardGrid(
          3,
          card(
            "Run the counter",
            "Install the tooling, inspect the starter structure, and render a first component without introducing a router yet.",
            "Onboarding",
            docLink("/getting-started/installation", "Installation and setup"),
          ),
          card(
            "Understand architecture",
            "Trace a .kpa file through Vite, custom element registration and a reactive DOM update.",
            "Architecture",
            docLink("/architecture", "System architecture"),
          ),
          card(
            "Build a real app",
            "Build a task list, add navigation and decide whether to use UI5 controls.",
            "Delivery",
            docLink("/examples", "Examples and composition"),
          ),
        ),
      ),
    ),
  },
  {
    path: "/getting-started",
    name: "documentation-getting-started",
    label: "Getting Started",
    description:
      "Choose the right KoppaJS setup path, understand the first project shape, and move from install to a running browser surface quickly.",
    eyebrow: "Getting Started",
    headline: "From an empty directory to a readable application shell.",
    lead: "Use create-koppajs to generate a starter, or add Core and the Vite plugin to an existing app. In both cases your entry module registers a custom element that you can use in HTML.",
    actions: [
      {
        label: "Installation",
        path: "/getting-started/installation",
        variant: "primary",
      },
      { label: "Manual Setup", path: "/getting-started/manual-setup" },
    ],
    toc: [
      { id: "entry-paths", label: "Entry paths" },
      { id: "starter-shape", label: "Starter shape" },
      { id: "next-steps", label: "Next steps" },
    ],
    navOrder: 20,
    bodyHtml: join(
      section(
        "entry-paths",
        "Choose A Path",
        "There are two supported entry points.",
        "Use the scaffolder when you want a ready baseline. Use manual setup when you want to integrate KoppaJS into an existing Vite codebase and keep every file explicit.",
        cardGrid(
          2,
          card(
            "Scaffold a new app",
            "Run create-koppajs once. It writes the project files and configures Vite. You do not import the generator in your app.",
            "Preferred",
            docLink("/getting-started/installation", "Open installation"),
          ),
          card(
            "Wire it manually",
            "Install core plus the Vite plugin yourself when you want to inspect every moving part and introduce KoppaJS into an existing repository deliberately.",
            "Explicit",
            docLink("/getting-started/manual-setup", "Open manual setup"),
          ),
        ),
      ),
      section(
        "starter-shape",
        "First Shape",
        "Open the Minimal starter.",
        "Follow index.html to src/main.ts, then look for the counter tag in app-view.kpa.",
        join(
          codeBlock(
            "Starter tree",
            "text",
            [
              "my-app/",
              "├── index.html",
              "├── package.json",
              "├── tsconfig.json",
              "├── vite.config.mjs",
              "├── public/",
              "│   ├── favicon.png",
              "│   └── koppajs-logo.png",
              "├── README.md",
              "└── src/",
              "    ├── main.ts",
              "    ├── style.css",
              "    ├── app-view.kpa",
              "    └── counter-component.kpa",
            ].join("\n"),
          ),
          list([
            `${ic("index.html")} owns the root custom element and the module entry.`,
            `${ic("src/main.ts")} registers components and calls ${ic("Core()")}.`,
            `${ic("app-view.kpa")} is a normal component, not a hidden framework file.`,
            `${ic("style.css")} is global by design. There is no hidden CSS scoping layer.`,
          ]),
        ),
      ),
      section(
        "next-steps",
        "Continue In Order",
        "Once the app runs, the next job is understanding why it runs that way.",
        "Stay close to the model instead of jumping straight into reference tables.",
        cardGrid(
          3,
          card(
            "Install",
            "Pin versions, install dependencies, and run the dev server.",
            "1",
            docLink("/getting-started/installation", "Open installation"),
          ),
          card(
            "Render",
            "Build a first component and inspect what the runtime expects.",
            "2",
            docLink("/getting-started/first-component", "Open first component"),
          ),
          card(
            "Understand",
            "Read the core concepts before adding routing or more packages.",
            "3",
            docLink("/core-concepts", "Open core concepts"),
          ),
        ),
      ),
    ),
  },
  {
    path: "/getting-started/installation",
    name: "documentation-getting-started-installation",
    label: "Installation",
    description:
      "Install KoppaJS with the supported runtime and build pipeline, then run the dev server from a clean baseline.",
    eyebrow: "Getting Started",
    headline: "Install the supported baseline without hidden setup.",
    lead: "Choose Minimal for a single view or Router for multiple pages. Both include Vite, TypeScript and a working counter. Neither starter includes tests.",
    actions: [
      {
        label: "Project Structure",
        path: "/getting-started/project-structure",
        variant: "primary",
      },
      { label: "Manual Setup", path: "/getting-started/manual-setup" },
    ],
    toc: [
      { id: "requirements", label: "Requirements" },
      { id: "commands", label: "Install commands" },
      { id: "scripts", label: "Workflow scripts" },
    ],
    navOrder: 21,
    parentPath: "/getting-started",
    bodyHtml: join(
      section(
        "requirements",
        "Requirements",
        "Check your Node.js version.",
        `Run ${ic("node --version")} before creating the project. The starter supplies Vite and TypeScript when you install its dependencies.`,
        table(
          ["Layer", "Requirement", "Reason"],
          [
            [
              "Node.js",
              ic(">=22.12.0"),
              "Required by create-koppajs and both generated projects.",
            ],
            [
              "Vite",
              "7 in the starters",
              "The KoppaJS Vite plugin also supports Vite 8 in existing projects.",
            ],
            [
              "TypeScript",
              "Included",
              "Checks TypeScript files. The plugin can transform .kpa scripts without a separate TypeScript installation.",
            ],
          ],
        ),
      ),
      section(
        "commands",
        "Commands",
        "Create the project, then start Vite.",
        `Choose one creation command. At the starter prompt, press Enter for Minimal or type ${ic("router")} for Router. Wait for project creation to finish before changing directories.`,
        join(
          codeBlock("Create with pnpm", "bash", "pnpm create koppajs my-app"),
          codeBlock(
            "Start with pnpm",
            "bash",
            "cd my-app\npnpm install\npnpm dev",
          ),
          codeBlock("Create with npm", "bash", "npm create koppajs my-app"),
          codeBlock("Or create with npx", "bash", "npx create-koppajs my-app"),
          codeBlock(
            "Start with npm",
            "bash",
            "cd my-app\nnpm install\nnpm run dev",
          ),
          callout(
            "Check the result",
            "Open the local URL printed by Vite. Click + to change the count from 0 to 1. In the Router starter, follow the Router link and use Back to return home.",
          ),
        ),
      ),
      section(
        "scripts",
        "Workflow Scripts",
        "Which scripts can you run?",
        "Both starters define these four scripts in package.json. Run them from your project directory.",
        table(
          ["Script", "Command", "Purpose"],
          [
            [ic("dev"), ic("vite --host"), "Start the development server."],
            [
              ic("build"),
              ic("tsc --noEmit && vite build"),
              "Create the production bundle after type validation.",
            ],
            [
              ic("typecheck"),
              ic("tsc --noEmit"),
              "Check types without building the app.",
            ],
            [
              ic("serve"),
              ic("vite preview"),
              "After npm run build, use npm run serve to preview the app.",
            ],
          ],
        ),
      ),
    ),
  },
  {
    path: "/getting-started/project-structure",
    name: "documentation-getting-started-project-structure",
    label: "Project Structure",
    description:
      "Learn the minimal file structure of a KoppaJS app and how each file participates in the runtime and build pipeline.",
    eyebrow: "Getting Started",
    headline: "A KoppaJS project should stay readable from the filesystem.",
    lead: "The starter shape is intentionally small. The files you see are the files that matter: entry HTML, a TypeScript bootstrap, a couple of components, and a build config.",
    actions: [
      {
        label: "First Component",
        path: "/getting-started/first-component",
        variant: "primary",
      },
      { label: "Installation", path: "/getting-started/installation" },
    ],
    toc: [
      { id: "tree", label: "Repository tree" },
      { id: "roles", label: "File roles" },
      { id: "variants", label: "Starter variants" },
    ],
    navOrder: 22,
    parentPath: "/getting-started",
    bodyHtml: join(
      section(
        "tree",
        "Filesystem",
        "Find the code behind the page.",
        "The Minimal starter keeps the counter and its parent in separate files. These are the files you will edit most often.",
        codeBlock(
          "Minimal starter layout",
          "text",
          [
            "src/",
            "├── main.ts",
            "├── style.css",
            "├── app-view.kpa",
            "└── counter-component.kpa",
            "",
            "index.html",
            "package.json",
            "tsconfig.json",
            "vite.config.mjs",
          ].join("\n"),
        ),
      ),
      section(
        "roles",
        "Roles",
        "How does the browser find the counter?",
        "Start at the module script in index.html and follow the imports.",
        cardGrid(
          2,
          card(
            "index.html",
            "Hosts the root custom element and loads the application entry module.",
            "Entry",
          ),
          card(
            "main.ts",
            "Registers components and starts the runtime. Nothing else should secretly boot the app.",
            "Bootstrap",
          ),
          card(
            "app-view.kpa",
            "Defines the root UI shell using the same component contract as every other component.",
            "Root component",
          ),
          card(
            "vite.config.mjs",
            "Installs the official Vite plugin and keeps the build surface explicit.",
            "Build config",
          ),
        ),
      ),
      section(
        "variants",
        "Variants",
        "Where is the counter in each starter?",
        "Both starters use src/counter-component.kpa. Change count: 0 to count: 5, reload the page and press +. You should see 6.",
        list([
          `In Minimal, ${ic("app-view.kpa")} contains the counter directly.`,
          `In Router, ${ic("app-view.kpa")} contains the outlet. ${ic("main.ts")} maps / to ${ic("home-page.kpa")}, which contains the counter. The other views are ${ic("router-page.kpa")} and ${ic("not-found-page.kpa")}.`,
        ]),
      ),
    ),
  },
  {
    path: "/getting-started/first-component",
    name: "documentation-getting-started-first-component",
    label: "First Component",
    description:
      "Build a first KoppaJS component using the real runtime contract: template, controller, explicit registration, and root bootstrap.",
    eyebrow: "Getting Started",
    headline:
      "Your first component should explain the runtime, not conceal it.",
    lead: "A small counter example is enough to show the complete contract: a .kpa component file, a bootstrap file, and a root custom element in the HTML page.",
    actions: [
      {
        label: "Core Concepts",
        path: "/core-concepts/components",
        variant: "primary",
      },
      { label: "Manual Setup", path: "/getting-started/manual-setup" },
    ],
    toc: [
      { id: "component-file", label: "Component file" },
      { id: "bootstrap-file", label: "Bootstrap file" },
      { id: "inspect-flow", label: "Inspect the flow" },
    ],
    navOrder: 23,
    parentPath: "/getting-started",
    bodyHtml: join(
      section(
        "component-file",
        "Component File",
        "A .kpa file keeps template, controller, and styles together.",
        "Here is a simplified version of src/counter-component.kpa. The template reads count and names the methods to call. The script sets the initial value and implements both buttons.",
        codeBlock(
          "counter-component.kpa",
          "kpa",
          [
            "[template]",
            '  <div class="counter-card">',
            '    <span class="counter-label">Counter</span>',
            '    <p class="counter-value" role="status" aria-live="polite">{{ count }}</p>',
            '    <div class="counter-buttons">',
            '      <button type="button" onClick="decrement">−</button>',
            '      <button type="button" onClick="increment">+</button>',
            "    </div>",
            "  </div>",
            "[/template]",
            "",
            "[ts]",
            "  return {",
            "    state: { count: 0 },",
            "    methods: {",
            "      increment() {",
            "        this.count++;",
            "      },",
            "      decrement() {",
            "        this.count--;",
            "      },",
            "    },",
            "  };",
            "[/ts]",
          ].join("\n"),
        ),
      ),
      section(
        "bootstrap-file",
        "Bootstrap File",
        "Registration is a visible step, not hidden convention.",
        "In Minimal, index.html contains <code>&lt;app-view&gt;&lt;/app-view&gt;</code> and loads src/main.ts. The app-view template places <code>&lt;counter-component&gt;&lt;/counter-component&gt;</code> inside it. In Router, keep the page registrations and router setup in your generated entry file.",
        codeBlock(
          "main.ts",
          "ts",
          [
            'import { Core } from "@koppajs/koppajs-core";',
            "",
            'import appView from "./app-view.kpa";',
            'import counterComponent from "./counter-component.kpa";',
            "",
            'Core.take(appView, "app-view");',
            'Core.take(counterComponent, "counter-component");',
            "Core();",
          ].join("\n"),
        ),
      ),
      section(
        "inspect-flow",
        "Inspect The Flow",
        "The browser behavior can be traced straight from the files.",
        "Click + twice, then − once. You should see the value move from 0 to 2 and back to 1.",
        join(
          list(
            [
              `${ic("Core.take(..., name)")} registers the component under an explicit custom-element tag.`,
              `${ic("Core()")} boots once and mounts every registered element that already exists in the DOM.`,
              `${ic("onClick")} binds a controller method directly from the template instead of routing through a hidden event layer.`,
              `State mutation on ${ic("this.count")} triggers DOM updates through the runtime's reactive component model.`,
            ],
            true,
          ),
          callout(
            "Next move",
            `After this first component, read ${docLink("/core-concepts/components", "Components")} and ${docLink("/core-concepts/reactivity", "Reactivity")} while the bootstrap is still fresh in memory.`,
            true,
          ),
        ),
      ),
    ),
  },
  {
    path: "/getting-started/manual-setup",
    name: "documentation-getting-started-manual-setup",
    label: "Manual Setup",
    description:
      "Integrate KoppaJS into a Vite project manually by installing core, the Vite plugin, and a visible bootstrap file.",
    eyebrow: "Getting Started",
    headline: "Manual setup keeps every moving part visible.",
    lead: "If you want to understand the build boundary in detail or integrate KoppaJS into an existing Vite project, wire it manually. The setup surface is intentionally small.",
    actions: [
      { label: "Routing", path: "/routing", variant: "primary" },
      { label: "Tooling", path: "/tooling" },
    ],
    toc: [
      { id: "dependencies", label: "Dependencies" },
      { id: "vite", label: "Vite config" },
      { id: "entry-html", label: "Entry HTML and bootstrap" },
    ],
    navOrder: 24,
    parentPath: "/getting-started",
    bodyHtml: join(
      section(
        "dependencies",
        "Dependencies",
        "Separate the runtime from the build step.",
        "Start with an existing Vite 7 or 8 project on Node.js 22.12.0 or later. Install Core for the browser and the plugin for Vite. Keep the existing Vite version and any TypeScript setup.",
        codeBlock(
          "Install commands",
          "bash",
          [
            "pnpm add @koppajs/koppajs-core",
            "pnpm add -D @koppajs/koppajs-vite-plugin",
          ].join("\n"),
        ),
      ),
      section(
        "vite",
        "Vite Config",
        "The official Vite plugin owns .kpa transformation.",
        "The runtime does not parse component files. It consumes the transformed module contract emitted by the build layer.",
        codeBlock(
          "vite.config.mjs",
          "ts",
          [
            'import { defineConfig } from "vite";',
            'import koppaPlugin from "@koppajs/koppajs-vite-plugin";',
            "",
            "export default defineConfig({",
            "  plugins: [koppaPlugin()],",
            "});",
          ].join("\n"),
        ),
      ),
      section(
        "entry-html",
        "HTML And Bootstrap",
        "The page still mounts a normal custom element.",
        "For a minimal page, create src/app-view.kpa, register it in src/main.ts and use its tag in index.html. If you already have a page, keep its existing markup and entry script.",
        join(
          cardGrid(
            2,
            codeBlock(
              "index.html",
              "html",
              [
                "<!doctype html>",
                '<html lang="en">',
                "  <head>",
                '    <meta charset="UTF-8" />',
                '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
                "    <title>My KoppaJS App</title>",
                "  </head>",
                "  <body>",
                "    <app-view></app-view>",
                '    <script type="module" src="/src/main.ts"></script>',
                "  </body>",
                "</html>",
              ].join("\n"),
            ),
            codeBlock(
              "main.ts",
              "ts",
              [
                'import { Core } from "@koppajs/koppajs-core";',
                "",
                'import appView from "./app-view.kpa";',
                "",
                'Core.take(appView, "app-view");',
                "Core();",
              ].join("\n"),
            ),
          ),
          codeBlock(
            "src/app-view.kpa",
            "kpa",
            "[template]\n  <h1>Hello, KoppaJS!</h1>\n[/template]",
          ),
          callout(
            "Check the result",
            "Start Vite and open the local URL. If the heading is missing, check that the tag in index.html matches the name passed to Core.take().",
            true,
          ),
        ),
      ),
    ),
  },
  {
    path: "/core-concepts",
    name: "documentation-core-concepts",
    label: "Core Concepts",
    description:
      "Learn the working model behind KoppaJS components, templates, state updates, props, slots, events, and lifecycle hooks.",
    eyebrow: "Core Concepts",
    headline: "KoppaJS stays understandable when each concept keeps one job.",
    lead: "The runtime model is small enough to hold in your head. Components render UI, state mutations trigger updates, templates declare bindings, and hooks let you coordinate side effects without hiding the order of execution.",
    actions: [
      {
        label: "Components",
        path: "/core-concepts/components",
        variant: "primary",
      },
      { label: "Lifecycle", path: "/core-concepts/lifecycle" },
    ],
    toc: [
      { id: "concept-map", label: "Concept map" },
      { id: "working-model", label: "Working model" },
      { id: "where-next", label: "Where next" },
    ],
    navOrder: 30,
    bodyHtml: join(
      section(
        "concept-map",
        "Map",
        "These topics form the runtime mental model.",
        "Start with the template and its state. Follow an event into a method, then identify the hook that runs after the DOM changes.",
        cardGrid(
          4,
          card(
            "Components",
            "Single-file components, explicit registration, and custom-element boundaries.",
            "Topic",
            docLink("/core-concepts/components", "Open components"),
          ),
          card(
            "Templates",
            "Interpolation, directives, loops, refs, and event binding.",
            "Topic",
            docLink("/core-concepts/templates", "Open templates"),
          ),
          card(
            "Reactivity",
            "State mutation, update filtering, and changed path semantics.",
            "Topic",
            docLink("/core-concepts/reactivity", "Open reactivity"),
          ),
          card(
            "Lifecycle",
            "Hook order and where imperative work belongs.",
            "Topic",
            docLink("/core-concepts/lifecycle", "Open lifecycle"),
          ),
        ),
      ),
      section(
        "working-model",
        "Model",
        "A KoppaJS app has a traceable execution path.",
        "That path stays stable even as the app grows into multiple routes or modules.",
        join(
          list(
            [
              `${ic("main.ts")} imports component modules and registers them through ${ic("Core.take(...)")}.`,
              `${ic("Core()")} boots the runtime once and mounts registered custom elements already present in the DOM.`,
              "Template bindings map visible state and methods to visible markup.",
              "Lifecycle hooks let you run side effects before mount, after processing, during updates, and before destroy.",
            ],
            true,
          ),
          codeBlock(
            "Working model",
            "ts",
            [
              'import { Core } from "@koppajs/koppajs-core";',
              "",
              'import appView from "./app-view.kpa";',
              'import counterComponent from "./counter-component.kpa";',
              "",
              'Core.take(counterComponent, "counter-component");',
              'Core.take(appView, "app-view");',
              "Core();",
            ].join("\n"),
          ),
        ),
      ),
      section(
        "where-next",
        "Continue",
        "Read the subtopics in build order.",
        "The most useful progression is component structure first, then template behavior, then reactivity and lifecycle.",
        cardGrid(
          3,
          card(
            "Structure",
            "Read how .kpa files are shaped and registered.",
            "1",
            docLink("/core-concepts/components", "Open components"),
          ),
          card(
            "Render",
            "Read how template expressions, loops, refs, and event bindings work.",
            "2",
            docLink("/core-concepts/templates", "Open templates"),
          ),
          card(
            "Update",
            "Read how state changes and hooks interact during runtime updates.",
            "3",
            docLink("/core-concepts/reactivity", "Open reactivity"),
          ),
        ),
      ),
    ),
  },
  {
    path: "/core-concepts/components",
    name: "documentation-core-concepts-components",
    label: "Components",
    description:
      "Understand the .kpa component file format, explicit registration, and why Components are the central building block of KoppaJS applications.",
    eyebrow: "Core Concepts",
    headline: "Define a component and register its tag.",
    lead: "A .kpa file describes a reusable element. Each instance has its own state. The tag name comes from registration, not from the filename.",
    actions: [
      {
        label: "Templates",
        path: "/core-concepts/templates",
        variant: "primary",
      },
      { label: "Props", path: "/core-concepts/props" },
    ],
    toc: [
      { id: "file-anatomy", label: "File anatomy" },
      { id: "registration", label: "Registration" },
      { id: "boundaries", label: "Component boundaries" },
    ],
    navOrder: 31,
    parentPath: "/core-concepts",
    bodyHtml: join(
      section(
        "file-anatomy",
        "Anatomy",
        "A .kpa file declares structure, logic, and style in one place.",
        "The sections are explicit enough that the build layer can transform them deterministically while the runtime receives a clear component contract.",
        join(
          table(
            ["Block", "Syntax", "Responsibility"],
            [
              [
                "Template",
                `${ic("[template] ... [/template]")}`,
                "HTML structure, interpolation, directives, and event bindings.",
              ],
              [
                "Script",
                `${ic("[ts] ... [/ts]")} or ${ic("[js] ... [/js]")}`,
                "State, methods, props, lifecycle hooks, and event tuple declarations.",
              ],
              [
                "Style",
                `${ic("[css]")} / ${ic("[scss]")} / ${ic("[sass]")}`,
                "Styles for the component. Selectors are global, so qualify them with your tag or a class.",
              ],
            ],
          ),
          codeBlock(
            "Component anatomy",
            "kpa",
            [
              "[template]",
              '  <section class="status-card">',
              "    <h2>{{ title }}</h2>",
              "    <p>{{ message }}</p>",
              "  </section>",
              "[/template]",
              "",
              "[ts]",
              "  return {",
              "    props: {",
              "      title: { type: 'string', required: true },",
              "      message: { type: 'string', default: 'Ready.' },",
              "    },",
              "  };",
              "[/ts]",
            ].join("\n"),
          ),
        ),
      ),
      section(
        "registration",
        "Registration",
        "Components do not auto-register from the filesystem.",
        "The bootstrap file decides which components are part of the application surface.",
        codeBlock(
          "Explicit registration",
          "ts",
          [
            'import { Core } from "@koppajs/koppajs-core";',
            "",
            'import appView from "./app-view.kpa";',
            'import statusCard from "./status-card.kpa";',
            "",
            'Core.take(appView, "app-view");',
            'Core.take(statusCard, "status-card");',
            "Core();",
          ].join("\n"),
        ),
      ),
      section(
        "boundaries",
        "Boundaries",
        "Keep component responsibilities small and visible.",
        "A component should either render UI, coordinate stateful behavior for a clear slice of the interface, or expose a reusable shell. It should not hide application wiring that belongs in the bootstrap, router, or build layer.",
        list([
          "Use props for inputs and custom events for parent communication.",
          "Keep service registration in plugins or modules, not inside presentational components.",
          "Prefix CSS selectors with the component tag or a local root class because styles are global by design.",
          "Move route ownership, application bootstrapping, and package wiring outside the component file.",
        ]),
      ),
    ),
  },
  {
    path: "/core-concepts/templates",
    name: "documentation-core-concepts-templates",
    label: "Templates",
    description:
      "Learn the KoppaJS template surface: interpolation, conditional branches, loops, refs, and direct event bindings.",
    eyebrow: "Core Concepts",
    headline: "Templates declare behavior close to the markup.",
    lead: "Use bindings for values and directives for conditions and loops. Interpolation can produce HTML. For untrusted plain text, set textContent on a dedicated element rather than interpolating raw values.",
    actions: [
      {
        label: "Reactivity",
        path: "/core-concepts/reactivity",
        variant: "primary",
      },
      { label: "Events", path: "/core-concepts/events" },
    ],
    toc: [
      { id: "directive-table", label: "Directive table" },
      { id: "examples", label: "Examples" },
      { id: "refs", label: "Refs and DOM access" },
    ],
    navOrder: 32,
    parentPath: "/core-concepts",
    bodyHtml: join(
      section(
        "directive-table",
        "Directives",
        "The template surface is compact enough to keep in active memory.",
        "That compactness is one of the main reasons KoppaJS stays readable in long-lived applications.",
        table(
          ["Concept", "Syntax", "Purpose"],
          [
            [
              "Interpolation",
              escapeHtml("{{ expression }}"),
              "Render text output from state or props.",
            ],
            [
              "Dynamic attribute",
              escapeHtml(':attr="expression"'),
              "Bind attributes directly from expressions.",
            ],
            [
              "Condition",
              escapeHtml('if="condition"'),
              "Render a branch only when the condition is truthy.",
            ],
            [
              "Else if",
              escapeHtml('else-if="condition"'),
              "Continue a conditional chain.",
            ],
            ["Else", escapeHtml("else"), "Fallback branch."],
            [
              "Loop",
              escapeHtml('loop="item in items"'),
              "Iterate over array items or object values.",
            ],
            [
              "Tuple loop",
              escapeHtml('loop="[key, value] in entries"'),
              "Read the key and value of each enumerable entry.",
            ],
            [
              "Ref",
              escapeHtml('ref="name"'),
              "Store an element reference on " + "$refs" + ".",
            ],
            [
              "Event",
              escapeHtml('onClick="method"'),
              "Bind a component method directly from markup.",
            ],
          ],
        ),
      ),
      section(
        "examples",
        "Examples",
        "Most template behavior fits into small, local examples.",
        "Try these snippets inside a template with status set to active, items set to an array of names and settings set to { theme: 'dark' }.",
        cardGrid(
          2,
          codeBlock(
            "Conditional rendering",
            "kpa",
            [
              `<p if="status === 'active'">Active</p>`,
              `<p else-if="status === 'pending'">Pending</p>`,
              "<p else>Archived</p>",
            ].join("\n"),
          ),
          codeBlock(
            "Loops",
            "kpa",
            [
              '<li loop="item in items">{{ item }}</li>',
              "",
              '<div loop="[key, value] in settings">',
              "  {{ key }} = {{ value }}",
              "</div>",
            ].join("\n"),
          ),
        ),
      ),
      section(
        "refs",
        "Refs",
        "Refs are the escape hatch for imperative DOM work.",
        "Use them when you need to focus an input, measure a box, or interact with a browser API after render. Do not use them to bypass the normal state-driven rendering model.",
        codeBlock(
          "Ref usage",
          "kpa",
          [
            "[template]",
            '  <input ref="searchInput" type="search" />',
            '  <button type="button" onClick="focusSearch">Focus</button>',
            "[/template]",
            "",
            "[ts]",
            "  return {",
            "    methods: {",
            "      focusSearch() {",
            "        $refs.searchInput?.focus();",
            "      },",
            "    },",
            "  };",
            "[/ts]",
          ].join("\n"),
        ),
      ),
    ),
  },
  {
    path: "/core-concepts/reactivity",
    name: "documentation-core-concepts-reactivity",
    label: "Reactivity",
    description:
      "See how KoppaJS state updates trigger rendering, how update paths are tracked, and when watchList should be used deliberately.",
    eyebrow: "Core Concepts",
    headline: "State changes are visible, direct, and intentionally ordinary.",
    lead: "Change state directly in a method. Core batches notifications, so several changes can lead to one render. Read the updated DOM in the updated hook, not immediately after the assignment.",
    actions: [
      {
        label: "Lifecycle",
        path: "/core-concepts/lifecycle",
        variant: "primary",
      },
      { label: "API", path: "/api" },
    ],
    toc: [
      { id: "state-model", label: "State model" },
      { id: "watch-list", label: "watchList" },
      { id: "changed-paths", label: "changedPaths" },
    ],
    navOrder: 33,
    parentPath: "/core-concepts",
    bodyHtml: join(
      section(
        "state-model",
        "State",
        "Reactive state lives in the returned component object.",
        "Mutating state is enough to trigger a rerender. You do not need a reducer layer or a separate setter API for ordinary component state changes.",
        codeBlock(
          "Reactive state",
          "ts",
          [
            "return {",
            "  state: {",
            "    count: 0,",
            '    status: "idle",',
            "  },",
            "  methods: {",
            "    increment() {",
            "      this.count++;",
            '      this.status = "updated";',
            "    },",
            "  },",
            "};",
          ].join("\n"),
        ),
      ),
      section(
        "watch-list",
        "watchList",
        "Use update filtering only when you have a specific reason.",
        "The default should be clarity, not premature optimization. Introduce watchList when a component is large enough that unfiltered updates become a real maintenance or performance concern.",
        join(
          codeBlock(
            "Filtered updates",
            "ts",
            [
              "return {",
              '  watchList: ["filters", "selectedId"],',
              "  state: {",
              "    filters: { status: 'open' },",
              "    selectedId: null,",
              "    auditTrail: [],",
              "  },",
              "};",
            ].join("\n"),
          ),
          callout(
            "Rule of thumb",
            "The filter matches path prefixes. Changing filters.status triggers an update because filters is listed. Changing auditTrail alone does not. Leave watchList out if the template reads all three fields.",
            true,
          ),
        ),
      ),
      section(
        "changed-paths",
        "changedPaths",
        "Update hooks expose which state paths changed.",
        "Use this when an imperative side effect depends on specific changes rather than every update.",
        table(
          ["Hook", "What you can inspect", "Good use"],
          [
            [
              ic("beforeUpdate"),
              ic("this.changedPaths"),
              "Prepare side effects before the DOM patch lands.",
            ],
            [
              ic("updated"),
              ic("this.changedPaths"),
              "Focus, measurement, or browser APIs after the new DOM is ready.",
            ],
          ],
        ),
      ),
    ),
  },
  {
    path: "/core-concepts/events",
    name: "documentation-core-concepts-events",
    label: "Events",
    description:
      "Handle DOM events, custom events, and event tuples explicitly in KoppaJS components without hidden controller layers.",
    eyebrow: "Core Concepts",
    headline:
      "Events stay close to the element or the explicit target definition.",
    lead: "KoppaJS supports direct template-bound methods and an event tuple surface for attaching listeners to elements, refs, or browser-level targets.",
    actions: [
      { label: "Props", path: "/core-concepts/props", variant: "primary" },
      { label: "Slots", path: "/core-concepts/slots" },
    ],
    toc: [
      { id: "template-events", label: "Template events" },
      { id: "event-tuples", label: "Event tuples" },
      { id: "custom-events", label: "Custom events" },
    ],
    navOrder: 34,
    parentPath: "/core-concepts",
    bodyHtml: join(
      section(
        "template-events",
        "Template Events",
        "Bind methods directly where the interaction happens.",
        "This keeps the event source visible in the template and the implementation visible in the controller.",
        codeBlock(
          "Direct event binding",
          "kpa",
          [
            "[template]",
            '  <button type="button" onClick="save">Save</button>',
            '  <p if="isSaving">Saving…</p>',
            "[/template]",
            "",
            "[ts]",
            "  return {",
            "    state: { isSaving: false },",
            "    methods: {",
            "      save() {",
            "        this.isSaving = true;",
            "      },",
            "    },",
            "  };",
            "[/ts]",
          ].join("\n"),
        ),
      ),
      section(
        "event-tuples",
        "Event Tuples",
        "Attach listeners to non-template targets when needed.",
        "The tuple contract is explicit enough that you can see the target and the handler without reading framework internals.",
        join(
          codeBlock(
            "Window-level listener",
            "ts",
            [
              "return {",
              "  state: { isOpen: true },",
              "  events: [",
              '    ["keydown", "window", function handleEscape(event) {',
              '      if (event.key === "Escape") {',
              "        this.isOpen = false;",
              "      }",
              "    }],",
              "  ],",
              "};",
            ].join("\n"),
          ),
          table(
            ["Target form", "Meaning"],
            [
              [ic('"window"'), "Bind directly to the global window object."],
              [
                ic('".selector"'),
                "Use a CSS selector inside the component boundary.",
              ],
              [ic('{ ref: "panel" }'), "Use a named ref as the event target."],
              [
                ic('{ ref: "list", selector: ".item" }'),
                "Select descendants under a ref root.",
              ],
            ],
          ),
        ),
      ),
      section(
        "custom-events",
        "Custom Events",
        "Send component-level signals upward when a parent needs to react.",
        "The child calls $emit with a name and a payload. Core calls matching onConfirm methods on ancestor components. This is not a DOM CustomEvent.",
        join(
          codeBlock(
            "Child controller",
            "ts",
            [
              "return {",
              "  state: { selectedId: 1 },",
              "  methods: {",
              "    submitSelection() {",
              '      $emit("confirm", { id: this.selectedId });',
              "    },",
              "  },",
              "};",
            ].join("\n"),
          ),
          codeBlock(
            "Parent controller",
            "ts",
            [
              "return {",
              "  state: { confirmedId: 0 },",
              "  methods: {",
              "    onConfirm(payload: { id: number }) {",
              "      this.confirmedId = payload.id;",
              "    },",
              "  },",
              "};",
            ].join("\n"),
          ),
        ),
      ),
    ),
  },
  {
    path: "/core-concepts/props",
    name: "documentation-core-concepts-props",
    label: "Props",
    description:
      "Define explicit component inputs with type checks, defaults, and required markers using the KoppaJS props contract.",
    eyebrow: "Core Concepts",
    headline: "Props make component inputs inspectable at the file boundary.",
    lead: "Use props for data that flows into a component from the outside. Keep defaults, required markers, and validation visible in the returned component object.",
    actions: [
      { label: "Slots", path: "/core-concepts/slots", variant: "primary" },
      { label: "Lifecycle", path: "/core-concepts/lifecycle" },
    ],
    toc: [
      { id: "definitions", label: "Definitions" },
      { id: "rules", label: "Rules" },
      { id: "two-way", label: "Binding notes" },
    ],
    navOrder: 35,
    parentPath: "/core-concepts",
    bodyHtml: join(
      section(
        "definitions",
        "Definitions",
        "Declare inputs with the same explicitness as state and methods.",
        "A prop definition should tell a future maintainer what the component expects before they read the implementation body.",
        codeBlock(
          "Prop definitions",
          "ts",
          [
            "return {",
            "  props: {",
            "    title: { type: 'string', required: true },",
            "    status: { type: 'string', default: 'idle' },",
            "    count: { type: 'number', default: 0 },",
            "    showActions: { type: 'boolean', default: false },",
            "  },",
            "};",
          ].join("\n"),
        ),
      ),
      section(
        "rules",
        "Rules",
        "Use prop validation to document the component boundary clearly.",
        "Keep prop contracts narrow and honest. If a component needs many inputs with deep coupling, consider splitting it into smaller parts.",
        table(
          ["Field", "Purpose"],
          [
            [
              ic("type"),
              "Expected runtime type name, such as string, number or boolean.",
            ],
            [
              ic("required"),
              "Marks the prop as mandatory at the component boundary.",
            ],
            [
              ic("default"),
              "Provides a fallback value when the consumer omits the prop.",
            ],
            [
              ic("regex"),
              "Adds lightweight validation for string props when needed.",
            ],
          ],
        ),
      ),
      section(
        "two-way",
        "Binding Notes",
        "Use two-way binding sparingly and only when the ownership is obvious.",
        "If a child component needs broad authority over parent state, the boundary is probably too loose. Favor clear input and explicit custom events before reaching for more coupled patterns.",
        callout(
          "Practical guidance",
          "Props should describe what the component needs to render or behave correctly. They should not become a side channel for application-level service wiring.",
          true,
        ),
      ),
    ),
  },
  {
    path: "/core-concepts/slots",
    name: "documentation-core-concepts-slots",
    label: "Slots",
    description:
      "Use default and named slots to compose layout shells without hiding where content originates.",
    eyebrow: "Core Concepts",
    headline: "Slots keep composition explicit when structure is reusable.",
    lead: "Slots are useful when a component owns structure but not every piece of content. They are especially helpful for shells, cards, frames, and route layouts.",
    actions: [
      {
        label: "Lifecycle",
        path: "/core-concepts/lifecycle",
        variant: "primary",
      },
      { label: "Examples", path: "/examples" },
    ],
    toc: [
      { id: "named-slots", label: "Named slots" },
      { id: "when-to-use", label: "When to use slots" },
      { id: "slot-discipline", label: "Slot discipline" },
    ],
    navOrder: 36,
    parentPath: "/core-concepts",
    bodyHtml: join(
      section(
        "named-slots",
        "Named Slots",
        "Use slots when structure is stable but content varies.",
        "Register both modules with Core.take() as page-frame and app-view before calling Core(). Place the app-view tag in your page. The caller supplies the header, body and footer.",
        join(
          codeBlock(
            "page-frame.kpa",
            "kpa",
            [
              "[template]",
              '  <section class="page-frame">',
              '    <header><slot name="header"></slot></header>',
              "    <main><slot></slot></main>",
              '    <footer><slot name="footer"></slot></footer>',
              "  </section>",
              "[/template]",
            ].join("\n"),
          ),
          codeBlock(
            "app-view.kpa",
            "kpa",
            [
              "[template]",
              "<page-frame>",
              '  <h1 slot="header">Project status</h1>',
              "  <p>Everything visible here is consumer-provided content.</p>",
              '  <small slot="footer">Updated every release.</small>',
              "</page-frame>",
              "[/template]",
            ].join("\n"),
          ),
        ),
      ),
      section(
        "when-to-use",
        "Use Cases",
        "Slots are best for composition, not for hiding application logic.",
        "If the component needs to decide how content is generated, props and state are usually the clearer contract. If it only needs to place consumer-owned content into known regions, slots are a good fit.",
        list([
          "Page layouts with a shared header and footer.",
          "Cards with optional header or footer regions.",
          "Toolbars or action bars where the shell owns spacing and semantics but not every button.",
        ]),
      ),
      section(
        "slot-discipline",
        "Slot Discipline",
        "Keep the ownership boundary narrow and stable.",
        "Slots work best when callers know exactly which regions exist and who is responsible for the content inside them.",
        table(
          ["Rule", "Why it matters"],
          [
            [
              "The consumer owns slot content and its state context.",
              "The shell stays presentational instead of becoming a hidden controller for caller-owned content.",
            ],
            [
              "The shell owns layout, semantics, and region placement.",
              "Composition stays reusable because the structure remains stable across callers.",
            ],
            [
              "Named slots should stay few and intentionally public.",
              "Too many slot names turn a simple layout shell into an undocumented layout DSL.",
            ],
            [
              "Supply empty states in the caller.",
              "The caller knows whether data is still loading or a result is empty.",
            ],
          ],
        ),
      ),
    ),
  },
  {
    path: "/core-concepts/lifecycle",
    name: "documentation-core-concepts-lifecycle",
    label: "Lifecycle",
    description:
      "Understand the order and purpose of KoppaJS lifecycle hooks so side effects stay predictable and cleanup stays explicit.",
    eyebrow: "Core Concepts",
    headline: "Lifecycle hooks are useful because their order is predictable.",
    lead: "KoppaJS exposes hook timing directly. That makes it easier to decide where to fetch data, measure the DOM, attach browser listeners, or clean up before removal.",
    actions: [
      { label: "API Reference", path: "/api", variant: "primary" },
      { label: "Routing", path: "/routing" },
    ],
    toc: [
      { id: "hook-order", label: "Hook order" },
      { id: "hook-usage", label: "Hook usage" },
    ],
    navOrder: 37,
    parentPath: "/core-concepts",
    bodyHtml: join(
      section(
        "hook-order",
        "Order",
        "Which hooks run on each render?",
        "Processing happens on the initial render and on updates. Mount hooks run only on the first successful mount.",
        join(
          table(
            ["Hook", "When", "Typical use"],
            [
              [
                ic("created"),
                "After script evaluation, before first mount.",
                "Prepare local state or read services.",
              ],
              [
                ic("processed"),
                "After template processing, before the DOM commit.",
                "Inspect the processed render before mounting or updating.",
              ],
              [
                ic("beforeMount"),
                "Immediately before the first DOM insertion.",
                "Final adjustments before initial render.",
              ],
              [
                ic("mounted"),
                "After the first DOM insertion.",
                "Focus management, measurement, or browser APIs.",
              ],
              [
                ic("beforeUpdate"),
                "After processing, before updating the DOM.",
                "Compare state or prepare imperative work.",
              ],
              [
                ic("updated"),
                "After rerendering during an update.",
                "React to the finished DOM state.",
              ],
              [
                ic("beforeDestroy"),
                "At teardown after the element disconnects.",
                "Tear down timers and listeners.",
              ],
              [
                ic("destroyed"),
                "After removal.",
                "Final teardown notification point.",
              ],
            ],
          ),
          codeBlock(
            "Lifecycle sequence",
            "text",
            [
              "Mount: created -> processed -> beforeMount -> mounted",
              "Update: processed -> beforeUpdate -> updated",
              "Disconnect: beforeDestroy -> destroyed",
            ].join("\n"),
          ),
        ),
      ),
      section(
        "hook-usage",
        "Usage",
        "Choose the hook that matches the side effect, not the one that merely works.",
        "Lifecycle confusion usually appears when imperative work is placed too early or cleanup is forgotten.",
        cardGrid(
          3,
          card(
            "Read services in created",
            "Use created when you need stores, plugins, or derived state before the first mount.",
            "Do",
          ),
          card(
            "Measure in mounted or updated",
            "DOM size, focus, and browser-only APIs belong after the element exists.",
            "Do",
          ),
          card(
            "Clean up in beforeDestroy",
            "Listeners, observers, and timers should leave when the component leaves.",
            "Do",
          ),
        ),
      ),
    ),
  },
  {
    path: "/routing",
    name: "documentation-routing",
    label: "Routing",
    description:
      "Integrate @koppajs/koppajs-router with explicit route definitions, metadata, and application-owned component tags.",
    eyebrow: "Routing",
    headline: "Give each page its own URL.",
    lead: "Add @koppajs/koppajs-router when users need links to individual views, Back and Forward navigation or redirects. The Router starter already includes it. Your app supplies the page components and metadata.",
    actions: [
      { label: "Tooling", path: "/tooling", variant: "primary" },
      { label: "Architecture", path: "/architecture" },
    ],
    toc: [
      { id: "route-definitions", label: "Route definitions" },
      { id: "router-bootstrap", label: "Router bootstrap" },
      { id: "route-presentation", label: "Route presentation" },
      { id: "behavior", label: "Runtime behavior" },
    ],
    navOrder: 40,
    bodyHtml: join(
      section(
        "route-definitions",
        "Routes",
        "Map a URL to a registered element.",
        "Give each page a title, description and componentTag. A redirect points to another route instead. Here /start redirects to Home and unknown paths use the fallback.",
        codeBlock(
          "src/app-routes.ts",
          "ts",
          [
            'import { type RouteDefinition } from "@koppajs/koppajs-router";',
            "",
            "export const routes = [",
            "  {",
            '    path: "/",',
            '    name: "home",',
            '    title: "Home",',
            '    description: "Landing page",',
            '    componentTag: "home-page",',
            "  },",
            "  {",
            '    path: "/start",',
            '    name: "start",',
            '    redirectTo: { name: "home" },',
            "  },",
            "  {",
            '    path: "*",',
            '    name: "not-found",',
            '    title: "Not found",',
            '    description: "Missing page",',
            '    componentTag: "not-found-page",',
            "  },",
            "] satisfies readonly RouteDefinition[];",
          ].join("\n"),
        ),
      ),
      section(
        "router-bootstrap",
        "Bootstrap",
        "Start the router when the outlet exists.",
        `This example uses a static ${ic('<main id="app-outlet"></main>')} in index.html and two page modules in src/pages. If a shell component renders the outlet, wait for the shell to mount before querying it. The Router starter already handles this.`,
        codeBlock(
          "src/main.ts",
          "ts",
          [
            'import { Core, whenComponentTreeReady } from "@koppajs/koppajs-core";',
            'import { KoppajsRouter } from "@koppajs/koppajs-router";',
            'import { routes } from "./app-routes";',
            'import home from "./pages/home-page.kpa";',
            'import fallback from "./pages/not-found-page.kpa";',
            "",
            'Core.take(home, "home-page");',
            'Core.take(fallback, "not-found-page");',
            "Core();",
            "",
            'const outlet = document.querySelector<HTMLElement>("#app-outlet");',
            "",
            "if (!outlet) {",
            '  throw new Error("App outlet not found.");',
            "}",
            "",
            "const router = new KoppajsRouter({",
            "  routes,",
            "  outlet,",
            "  root: document,",
            '  scrollBehavior: "auto",',
            "  presentation: { waitUntilReady: whenComponentTreeReady },",
            "});",
            "",
            "router.init();",
          ].join("\n"),
        ),
      ),
      section(
        "route-presentation",
        "Route presentation",
        "Keep the previous page visible while the next one mounts.",
        `Since 0.2.0, Router accepts an optional ${ic("presentation.waitUntilReady")} adapter. Pass the ${docLink("/api", "Core 3.1.0 readiness helper")} directly so it receives the new route element and an abort signal. Without this option the router replaces the outlet synchronously.`,
        list([
          "The URL changes first. Both pages can be connected in the outlet, so scope DOM queries to the route element.",
          "Once the new tree is ready, the router reveals it, updates metadata and emits the route-change event. After hooks and scrolling also follow successful presentation.",
          `A rejection or timeout (15 seconds by default) keeps the previous page visible without rolling back the URL. Navigating to the same URL retries the request. Use ${ic("presentation.timeoutMs")} to set a deadline and ${ic("presentation.onError")} to offer a retry.`,
          `A newer navigation or ${ic("router.destroy()")} aborts the pending wait without calling the error handler.`,
        ]),
      ),
      section(
        "behavior",
        "Behavior",
        "The router owns navigation mechanics, not page semantics.",
        "For a task list, your app decides what /tasks displays. Router matches the URL, renders the registered element and applies the title and description. If the app lives under a subpath, set basePath and use router.hrefFor() for browser links.",
        table(
          ["Concern", "Owned by router", "Owned by app"],
          [
            ["Path matching", "Yes", "No"],
            ["History API updates", "Yes", "No"],
            [
              "Page titles and descriptions",
              "Only applies what the route record declares",
              "Defines the values",
            ],
            ["Custom element registration", "No", "Yes"],
            ["Content and copy", "No", "Yes"],
          ],
        ),
      ),
    ),
  },
  {
    path: "/tooling",
    name: "documentation-tooling",
    label: "Tooling",
    description:
      "Compile .kpa files with Vite, check TypeScript and run component diagnostics in your editor or CI.",
    eyebrow: "Tooling",
    headline: "Build and check your components.",
    lead: "The Vite plugin builds the modules your app imports. Developer tools such as kpa-check and the VS Code extension inspect your source without becoming part of the running app.",
    actions: [
      { label: "Examples", path: "/examples", variant: "primary" },
      { label: "API", path: "/api" },
    ],
    toc: [
      { id: "vite-plugin", label: "Vite plugin" },
      { id: "type-checking", label: "Type checking" },
      { id: "repository-baseline", label: "Component checks" },
      { id: "quality-gates", label: "Quality gates" },
    ],
    navOrder: 50,
    bodyHtml: join(
      section(
        "vite-plugin",
        "Vite Plugin",
        "Import .kpa files through Vite.",
        "The plugin transforms templates, scripts and styles in development and production. It does not register tags, run controllers or check the types inside your templates.",
        codeBlock(
          "vite.config.mjs",
          "ts",
          [
            'import { defineConfig } from "vite";',
            'import koppaPlugin from "@koppajs/koppajs-vite-plugin";',
            "",
            "export default defineConfig({",
            "  plugins: [koppaPlugin()],",
            "});",
          ].join("\n"),
        ),
      ),
      section(
        "type-checking",
        "Typing",
        "What does each check cover?",
        "Both starters run tsc --noEmit before vite build. TypeScript checks your .ts files and the declared shape of .kpa imports, not the contents of .kpa files. The test tools below are optional and require separate setup.",
        table(
          ["Check", "Suggested command", "Purpose"],
          [
            [
              "Type check",
              ic("tsc --noEmit"),
              "Validate TypeScript and component import types.",
            ],
            ["Build", ic("vite build"), "Create the production bundle."],
            [
              "Unit tests",
              ic("vitest run"),
              "Protect route and runtime contracts in isolation.",
            ],
            [
              "Browser tests",
              ic("playwright test"),
              "Verify navigation and rendered behavior in a real browser.",
            ],
          ],
        ),
      ),
      section(
        "repository-baseline",
        "Component checks",
        "Check .kpa files from your terminal.",
        "Install kpa-check as a development dependency. Run it against src locally or in a CI job. Add --json for machine-readable diagnostics.",
        join(
          codeBlock(
            "Install and run kpa-check",
            "bash",
            "npm install --save-dev @koppajs/koppajs-kpa-check\nnpx kpa-check src",
          ),
          callout(
            "In VS Code",
            `Use the VS Code extension for feedback while editing. You do not need to install Language Core or Language Server in your app. See ${docLink("/packages", "Developer tools and integrations")} for the repositories.`,
          ),
        ),
      ),
      section(
        "quality-gates",
        "Quality gates",
        "Check the built app in a browser.",
        "Diagnostics cannot tell you whether the right control receives focus, a link works after a reload or a counter updates exactly once.",
        list([
          "Run npm run build and then npm run serve in a starter project.",
          "Open the preview URL and activate the counter with the keyboard. In a routed app, also test deep links, Back and an unknown URL.",
          "Automate these checks with a browser test when you add a test runner to your project.",
        ]),
      ),
    ),
  },
  {
    path: "/examples",
    name: "documentation-examples",
    label: "Examples",
    description:
      "Study practical KoppaJS examples ranging from small patterns to a route-based application shell and todo-style composition.",
    eyebrow: "Examples",
    headline: "From a task list to a routed app.",
    lead: "Start with one component and give it a page when you need a shareable URL. If your app already uses UI5 Web Components, register the adapter independently of routing.",
    actions: [
      { label: "Packages", path: "/packages", variant: "primary" },
      { label: "Migration", path: "/migration" },
    ],
    toc: [
      { id: "small-patterns", label: "Small patterns" },
      { id: "app-shape", label: "Application shape" },
      { id: "reference-scenarios", label: "Reference scenarios" },
      { id: "what-to-copy", label: "UI5 adapter" },
    ],
    navOrder: 60,
    bodyHtml: join(
      section(
        "small-patterns",
        "Patterns",
        "Show or hide a list of tasks.",
        `Replace the Minimal starter’s ${ic("src/app-view.kpa")} with this component. The button changes local state. The conditional list renders one item per task.`,
        codeBlock(
          "src/app-view.kpa",
          "kpa",
          [
            "[template]",
            '  <button type="button" onClick="toggle">Toggle tasks</button>',
            '  <ul if="visible">',
            '    <li loop="task in tasks">{{ task }}</li>',
            "  </ul>",
            "[/template]",
            "",
            "[ts]",
            "  return {",
            '    state: { visible: true, tasks: ["Review", "Publish"] },',
            "    methods: {",
            "      toggle() {",
            "        this.visible = !this.visible;",
            "      },",
            "    },",
            "  };",
            "[/ts]",
          ].join("\n"),
        ),
      ),
      section(
        "app-shape",
        "Application Shape",
        "Give the task list a permanent link.",
        "This is one possible layout, not the generated starter tree. Move the list into todo-list.kpa, register it as todo-list and render that tag in tasks-page.kpa. Register the page as tasks-page before calling Core().",
        codeBlock(
          "Route-based app structure",
          "text",
          [
            "src/",
            "├── main.ts",
            "├── app-routes.ts",
            "├── components/",
            "│   ├── app-shell.kpa",
            "│   ├── todo-list.kpa",
            "│   └── todo-form.kpa",
            "└── pages/",
            "    ├── home-page.kpa",
            "    ├── tasks-page.kpa",
            "    └── not-found-page.kpa",
          ].join("\n"),
        ),
      ),
      section(
        "reference-scenarios",
        "Reference Scenarios",
        "Connect the route and the link.",
        `Add this record to the ${docLink("/routing", "route table")} before the fallback. Place the link in your shell outside the outlet. This example assumes the app is served at /.`,
        join(
          codeBlock(
            "Route record",
            "ts",
            [
              "{",
              '  path: "/tasks",',
              '  title: "Tasks",',
              '  description: "Open tasks",',
              '  componentTag: "tasks-page",',
              "}",
            ].join("\n"),
          ),
          codeBlock(
            "Shell link",
            "html",
            '<a href="/tasks" data-route="/tasks">Tasks</a>',
          ),
          callout(
            "Test the link",
            "Open Tasks, hide the list and navigate back. Then load /tasks directly. Configure your server to serve index.html at that path.",
          ),
        ),
      ),
      section(
        "what-to-copy",
        "UI5 adapter",
        "Use UI5 controls with or without Router.",
        `Add ${ic("@koppajs/koppajs-ui5")} to the Minimal starter and register the adapter before boot. Keep your existing component registrations. This example loads the main UI5 controls.`,
        join(
          codeBlock(
            "src/main.ts",
            "ts",
            [
              'import { Core } from "@koppajs/koppajs-core";',
              'import { createKoppajsUi5Module } from "@koppajs/koppajs-ui5";',
              'import appView from "./app-view.kpa";',
              'import counter from "./counter-component.kpa";',
              "",
              'Core.take(createKoppajsUi5Module({ packages: ["main"] }));',
              'Core.take(appView, "app-view");',
              'Core.take(counter, "counter-component");',
              "Core();",
            ].join("\n"),
          ),
          callout(
            "Use the native tag",
            `In the task example, change the button tag to ${ic("ui5-button")} and keep ${ic('onClick="toggle"')} for the click. For UI5-specific custom events use the adapter’s ${ic("onUi5...")} convention.`,
          ),
        ),
      ),
    ),
  },
  {
    path: "/api",
    name: "documentation-api",
    label: "API",
    description:
      "Reference the stable public surfaces across the KoppaJS runtime model: bootstrap API, component return object, directives, and lifecycle hooks.",
    eyebrow: "API",
    headline: "Use the API page when you need exact contract language.",
    lead: "This reference keeps the most important runtime contracts in one place: bootstrapping, component return fields, template directives, and lifecycle semantics.",
    actions: [
      { label: "Packages", path: "/packages", variant: "primary" },
      { label: "Architecture", path: "/architecture" },
    ],
    toc: [
      { id: "core-api", label: "Core API" },
      { id: "tree-readiness", label: "Component tree readiness" },
      { id: "component-contract", label: "Component contract" },
      { id: "template-api", label: "Template API" },
      { id: "limitations", label: "Known limitations" },
    ],
    navOrder: 70,
    bodyHtml: join(
      section(
        "core-api",
        "Core API",
        "Register components before starting Core.",
        "Call Core() once after registration. It starts the runtime but does not return a promise for the entire component tree.",
        table(
          ["API", "Purpose"],
          [
            [
              ic("Core.take(componentSource, name)"),
              "Register a component definition under a custom-element tag.",
            ],
            [
              ic("Core.take(pluginOrModule)"),
              "Install an application-wide plugin or module.",
            ],
            [
              ic("Core()"),
              "Initialize the runtime and mount registered elements found in the DOM.",
            ],
          ],
        ),
      ),
      section(
        "tree-readiness",
        "Component tree readiness",
        "Wait for the first mount of a connected component tree.",
        `Core 3.1.0 exports ${ic("whenComponentTreeReady(root: HTMLElement, signal?: AbortSignal): Promise<void>")}. Insert the root first. The promise includes nested KoppaJS components discovered in the light DOM and their asynchronous ${ic("mounted")} hooks.`,
        join(
          codeBlock(
            "Mount a view",
            "ts",
            [
              'import { whenComponentTreeReady } from "@koppajs/koppajs-core";',
              "",
              "export async function mountView(",
              "  outlet: HTMLElement,",
              "  routeRoot: HTMLElement,",
              "  navigationSignal?: AbortSignal,",
              ") {",
              "  outlet.append(routeRoot);",
              "  await whenComponentTreeReady(routeRoot, navigationSignal);",
              "}",
            ].join("\n"),
          ),
          list([
            "Fatal initialization or first-render failures, disconnection and abort reject the promise. Handled lifecycle errors do not. Aborting stops the wait, not component initialization.",
            "Unknown elements and non-Core wrappers do not block readiness. Shadow trees, later updates and browser paint are outside this wait.",
            `For routed views, let the ${docLink("/routing", "router")} manage cancellation and when the page becomes visible.`,
          ]),
        ),
      ),
      section(
        "component-contract",
        "Component Contract",
        "A component controller returns one explicit object.",
        "That object is where runtime behavior becomes visible to the reader.",
        table(
          ["Field", "Meaning"],
          [
            [ic("state"), "Reactive component-local state."],
            [
              ic("methods"),
              "Template-callable methods and controller helpers.",
            ],
            [
              ic("props"),
              "Component inputs with optional runtime checks and defaults.",
            ],
            [
              ic("events"),
              "Explicit listener tuples for refs, selectors, window, or other targets.",
            ],
            [
              ic("watchList"),
              "Optional path prefixes that select which state changes trigger a render.",
            ],
            [
              ic("created / mounted / updated / beforeDestroy / ..."),
              "Lifecycle hooks for effect timing and cleanup.",
            ],
          ],
        ),
      ),
      section(
        "template-api",
        "Template API",
        "The directive surface stays compact and intentionally literal.",
        "If you know the directives, you can read most templates without consulting framework internals.",
        table(
          ["Directive", "Syntax", "Purpose"],
          [
            [
              "Interpolation",
              escapeHtml("{{ value }}"),
              "Render expression output. This can produce HTML. Use textContent for untrusted plain text.",
            ],
            [
              "Dynamic attribute",
              escapeHtml(':href="url"'),
              "Bind an attribute from state or props.",
            ],
            [
              "Condition",
              escapeHtml('if="condition"'),
              "Render a conditional branch.",
            ],
            [
              "Loop",
              escapeHtml('loop="item in items"'),
              "Render a collection.",
            ],
            [
              "Ref",
              escapeHtml('ref="panel"'),
              "Expose an element on " + "$refs" + ".",
            ],
            [
              "Event",
              escapeHtml('onClick="handleClick"'),
              "Bind a controller method to a DOM event.",
            ],
          ],
        ),
      ),
      section(
        "limitations",
        "Known Limitations",
        "Which constraints affect your implementation?",
        "These are practical constraints you should factor into production design decisions.",
        table(
          ["Constraint", "Implication", "Workaround"],
          [
            [
              "No automatic CSS scoping",
              "Selectors are global.",
              "Prefix selectors with the component tag or a root class.",
            ],
            [
              "No SSR contract",
              "Rendering is browser-first.",
              "Deploy as a client-side application surface.",
            ],
            [
              "Custom element tags require a hyphen",
              "Names like myapp are invalid.",
              "Use tags such as app-view or status-card.",
            ],
            [
              "Nested array items",
              "Changing a field inside an item may not trigger a render. Replacing the whole array gives its items new identities.",
              `Replace the changed item: ${ic("this.items[i] = { ...this.items[i], done: true }")}.`,
            ],
          ],
        ),
      ),
    ),
  },
  {
    path: "/packages",
    name: "documentation-packages",
    label: "Packages",
    description:
      "Choose the framework packages for your application, find developer tools and explore the projects behind the guides and website.",
    eyebrow: "Packages",
    headline: "Choose the packages your application needs.",
    lead: "Start with Core and the Vite plugin for .kpa components. Add Router for views with their own URLs or the UI5 adapter for UI5 Web Components. Neither extension requires the other.",
    actions: [
      {
        label: "Manual Setup",
        path: "/getting-started/manual-setup",
        variant: "primary",
      },
      { label: "Architecture", path: "/architecture" },
    ],
    toc: [
      { id: "official-packages", label: "Framework Packages" },
      { id: "combinations", label: "Starter choices" },
      { id: "selection", label: "Developer Tools" },
      { id: "supporting-projects", label: "Supporting Projects" },
    ],
    navOrder: 80,
    bodyHtml: join(
      section(
        "official-packages",
        "Framework Packages",
        "What builds and runs your app?",
        "Core runs in the browser. The Vite plugin is a development dependency because it compiles your components before the browser loads them.",
        cardGrid(
          2,
          ...framework.map((item) =>
            card(
              item.name,
              item.summary,
              item.role,
              `<p>${ic(item.installCommand)}</p><p>${docLink(item.docsPath, item.name + " guide")} · ${repositoryLink(item)}</p>`,
            ),
          ),
        ),
      ),
      section(
        "combinations",
        "Starter choices",
        "What does each starter include?",
        `Run ${ic("npm create koppajs my-app")} and choose a template. You can also add Router later without creating another project.`,
        list([
          `<strong>Minimal:</strong> Core and the Vite plugin. Start here for a widget or a single view.`,
          `<strong>Router:</strong> the same two packages plus Router, a second page and a fallback for unknown URLs.`,
          `For UI5 controls, add the adapter separately to either starter. See the ${docLink("/examples", "UI5 example")} for registration.`,
        ]),
      ),
      section(
        "selection",
        "Developer Tools",
        "What helps you write and check components?",
        `The generator creates files once. The CLI and editor help you work on them. None runs in the browser. See ${docLink("/tooling", "Tooling")} for checks you can run in CI.`,
        join(
          list(
            developerTools
              .filter((item) => item.usage === "workflow")
              .map((item) => `${item.summary} ${repositoryLink(item)}`),
          ),
          callout(
            "Building an editor integration?",
            developerTools
              .filter((item) => item.usage === "infrastructure")
              .map((item) => `${repositoryLink(item)}: ${item.summary}`)
              .join(" "),
            true,
          ),
        ),
      ),
      section(
        "supporting-projects",
        "Supporting Projects",
        "Where can you learn or contribute?",
        "These projects explain KoppaJS. You can read or contribute to them without adding anything to your app.",
        list(
          resources.map((item) => `${repositoryLink(item)}: ${item.summary}`),
        ),
      ),
    ),
  },
  {
    path: "/architecture",
    name: "documentation-architecture",
    label: "Architecture",
    description:
      "Follow a .kpa component from Vite transformation to custom element registration, lifecycle hooks and reactive DOM updates.",
    eyebrow: "Architecture",
    headline: "How a .kpa file becomes a live element.",
    lead: "A counter starts as a template and a method. Vite turns the file into a module. Your app gives it a tag, and Core connects each instance to the DOM.",
    actions: [
      { label: "FAQ", path: "/faq", variant: "primary" },
      { label: "Migration", path: "/migration" },
    ],
    toc: [
      { id: "layers", label: "From source to DOM" },
      { id: "runtime-build-time", label: "Build and runtime" },
      { id: "contracts", label: "Component instances" },
    ],
    navOrder: 90,
    bodyHtml: join(
      section(
        "layers",
        "From source to DOM",
        "Follow the counter through its first click.",
        `Open the ${docLink("/getting-started/first-component", "counter example")} and follow the same tag from the entry module to the page.`,
        list(
          [
            `The Vite plugin extracts the template, transforms the script and processes any styles in ${ic("counter-component.kpa")} when you import it.`,
            `${ic('Core.take(counterComponent, "counter-component")')} associates the module with a tag. ${ic("Core()")} defines the registered custom elements.`,
            `When the element connects, Core creates its state, processes the template, binds events and commits the initial DOM. Use ${ic("mounted")} to access that DOM.`,
            `Clicking + calls ${ic("increment()")}. Core batches state notifications, evaluates the template again and reconciles the result with the existing nodes. The count changes without replacing the button.`,
          ],
          true,
        ),
      ),
      section(
        "runtime-build-time",
        "Build and runtime",
        "Where should you look when something fails?",
        "An import failure happens before the browser can mount a component. A missing registration or event handler is a runtime problem.",
        table(
          ["Symptom", "Check", "Next step"],
          [
            [
              "Vite cannot import a .kpa file",
              "Build configuration",
              docLink("/tooling", "Check the Vite plugin"),
            ],
            [
              "The tag stays empty",
              "Tag name, registration order and initialization errors",
              docLink("/core-concepts/components", "Check registration"),
            ],
            [
              "Clicking changes state but not the label",
              "The binding and any watchList filters",
              docLink("/core-concepts/reactivity", "Trace the update"),
            ],
          ],
        ),
      ),
      section(
        "contracts",
        "Component instances",
        "One registration, two independent counters.",
        "In the Minimal starter, replace the template in app-view.kpa with these two tags. Press + on the first counter. Only its own count changes.",
        join(
          codeBlock(
            "Two counters in app-view.kpa",
            "kpa",
            [
              "[template]",
              "  <counter-component></counter-component>",
              "  <counter-component></counter-component>",
              "[/template]",
            ].join("\n"),
          ),
          callout(
            "Optional integrations",
            `Use ${docLink("/routing", "Router")} to choose which page to mount for a URL. The ${docLink("/examples", "UI5 adapter")} loads controls and bridges custom events. Neither changes how you register a counter.`,
          ),
        ),
      ),
    ),
  },
  {
    path: "/faq",
    name: "documentation-faq",
    label: "FAQ",
    description:
      "Decide whether KoppaJS fits your browser app and which integrations you need.",
    eyebrow: "FAQ",
    headline: "Does KoppaJS fit your app?",
    lead: "Start with how your app renders, how users navigate and which tools your team already uses.",
    actions: [
      { label: "Migration", path: "/migration", variant: "primary" },
      { label: "Overview", path: "/overview" },
    ],
    toc: [
      { id: "product-fit", label: "Product fit" },
      { id: "runtime-tradeoffs", label: "Runtime tradeoffs" },
      { id: "package-boundaries", label: "Package boundaries" },
    ],
    navOrder: 100,
    bodyHtml: join(
      section(
        "product-fit",
        "Product Fit",
        "What kind of application is KoppaJS good for?",
        "Use it for browser interfaces such as dashboards and forms, or add a custom element to an existing page.",
        callout(
          "Need server-rendered components?",
          "Core renders in the browser. If your first response must contain the rendered component HTML, plan that output separately before adopting KoppaJS.",
        ),
      ),
      section(
        "runtime-tradeoffs",
        "Runtime Tradeoffs",
        "What do I need to manage myself?",
        "Your app chooses its element names, CSS conventions and navigation structure.",
        list([
          "Use unique custom element names with a hyphen, such as task-list.",
          "Styles are not scoped automatically. Prefix selectors with your component tag or a dedicated class.",
          "For client-side routes, configure your server to return the app entry page on a direct visit to a nested URL.",
        ]),
      ),
      section(
        "package-boundaries",
        "Package choices",
        "Do I need Router or a UI5 installation?",
        "No. Core and the Vite plugin are enough for a .kpa counter. Router adds URL-based navigation. The UI5 adapter integrates UI5 Web Components, even on a single page.",
        callout(
          "What about the editor tools?",
          `The VS Code extension and kpa-check provide diagnostics during development. Your app runs without them. Compare ${docLink("/packages", "packages and tools")} by task.`,
          true,
        ),
      ),
    ),
  },
  {
    path: "/migration",
    name: "documentation-migration",
    label: "Migration",
    description:
      "Add a component to an existing Vite project or upgrade the packages in a KoppaJS application.",
    eyebrow: "Migration",
    headline: "Migrate one component at a time.",
    lead: "Keep the current page and its URLs working while you replace one interactive element. Test that element in the production build before moving the next one.",
    actions: [
      { label: "Overview", path: "/overview", variant: "primary" },
      { label: "Packages", path: "/packages" },
    ],
    toc: [
      { id: "incremental-plan", label: "Incremental plan" },
      { id: "from-earlier-koppajs", label: "From earlier KoppaJS" },
      { id: "release-checks", label: "Release checks" },
    ],
    navOrder: 110,
    bodyHtml: join(
      section(
        "incremental-plan",
        "Incremental Plan",
        "Add KoppaJS to an existing Vite app.",
        `Use ${docLink("/getting-started/manual-setup", "Manual Setup")} for an existing project. To compare with a starter, run create-koppajs in a new directory, not over your application.`,
        list(
          [
            "Add Core to your dependencies and the KoppaJS plugin to your Vite configuration. Keep existing plugins in place.",
            "Choose a widget, register its tag before calling Core() and insert it where the old widget lived. Avoid letting two renderers update the same nodes.",
            "Test the original inputs, keyboard behavior and cleanup after removing the element. Keep your existing router unless navigation itself is changing.",
          ],
          true,
        ),
      ),
      section(
        "from-earlier-koppajs",
        "From earlier KoppaJS",
        "Which versions are you changing?",
        "Compare each installed package with its release notes. The runtime, Vite integration and optional adapters have independent versions.",
        list([
          `For Core 3, register components with ${ic("Core.take()")} and start the runtime once with ${ic("Core()")}. Do not use the older ${ic("initDomEnvironment")} bootstrap.`,
          `Vite plugin 2 needs Node.js 22.12.0 or later and Vite 7 or 8. Use a target of ES2015 or newer. The transform does not support ${ic("emitDecoratorMetadata")}. Keep TypeScript for your own type checks.`,
          `If you want to keep the current page visible while the next mounts, pair Router 0.2 or later with Core 3.1 or later and configure ${docLink("/routing", "route presentation")}.`,
        ]),
      ),
      section(
        "release-checks",
        "Release checks",
        "Verify the production build.",
        "In either starter, run npm run build followed by npm run serve. In an existing project, use the equivalent scripts from your manifest.",
        list([
          "Open the migrated page directly. Exercise the widget, remove it and mount it again. Each click should still trigger exactly one update.",
          "If you changed routing, reload a nested URL, try Back and Forward, then check an unknown path and the page title.",
          "Run your existing tests. If you added .kpa diagnostics, run them alongside the TypeScript check.",
        ]),
      ),
    ),
  },
] as const satisfies readonly DocumentationPageDefinition[];

export const documentationPageMap = new Map(
  documentationPages.map((page) => [page.path, page]),
) as Map<string, DocumentationPageDefinition>;

export const documentationNavigationRootPaths = [
  "/overview",
  "/getting-started",
  "/core-concepts",
  "/routing",
  "/tooling",
  "/examples",
  "/api",
  "/packages",
  "/architecture",
  "/faq",
  "/migration",
] as const;

export const getDocumentationPage = (
  path: string,
): DocumentationPageDefinition | undefined =>
  documentationPageMap.get(path === "/" ? "/overview" : path);
