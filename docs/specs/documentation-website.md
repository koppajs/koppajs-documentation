# Documentation Website

- Status: Approved
- Owner: repository maintainers

## Scope

This spec defines the runtime and verification baseline for the KoppaJS
documentation website hosted in this repository.

## Behavior

- Owned documentation prose and standalone HTML metadata must use English. The
  standalone document declares `lang="en"`; routes and user-authored values remain
  unchanged.
- The repository must provide a Vite-powered KoppaJS application shell.
- The app shell must render routed documentation pages through
  `@koppajs/koppajs-router`.
- The top-level route set must include overview, getting started, package
  guidance, testing guidance, `/api`, `/routing`, and an explicit catch-all
  fallback route.
- `/api` explains Core tree readiness, its limits and rejection cases. `/routing`
  shows the optional presentation adapter, cancellation and failure behavior.
- Standalone article and section headings balance their lines within the reading
  column. Article titles use the available width rather than a fixed character
  limit and scale down on small screens without changing the embedded theme.
- Standalone boot passes Core's `whenComponentTreeReady` to the router as
  `presentation.waitUntilReady`. The router applies metadata and notifies
  listeners only after the nested documentation layout mounts.
- Embedded exports keep their entry points and route options. Registering
  documentation does not boot Core or configure a router for the host.
- The website must explain the roles of `@koppajs/koppajs-core`,
  `@koppajs/koppajs-vite-plugin`, and `@koppajs/koppajs-router` without
  duplicating package-local release or implementation contracts verbatim.

## Public ecosystem

`src/ecosystem.ts` is the catalog for `/packages` and embedded consumers.
Admit only repositories listed by the unauthenticated GitHub organization API
(`https://api.github.com/orgs/koppajs/repos?type=public&per_page=100`). Check
visibility when changing the catalog and before release. Do not query GitHub
from the application or infer visibility from npm publication or a local checkout.
If a project is not public, omit it entirely, including examples and metadata.

Classify each project once by what it does for an application developer:

- **Framework Packages** build or run the application: `koppajs-core` (runtime),
  `koppajs-vite-plugin` (build integration for `.kpa`), `koppajs-router`
  (optional navigation), `koppajs-ui5` (optional UI5 adapter).
- **Developer Tools** support development: `create-koppajs` (generation),
  `koppajs-kpa-check` (diagnostics), `koppajs-vscode-extension` (editor),
  `koppajs-language-core` and `koppajs-language-server` (tool infrastructure).
- **Supporting Projects** explain or present KoppaJS: `koppajs-website` and
  `koppajs-documentation`. Link to them as resources, never as dependencies.

A development dependency can implement a framework build step. An optional
adapter is still a framework package. Only show installation instructions for
available packages, not every public repository. Keep host integration in
contributor documentation. Preserve the existing routes and section anchors.

## Constraints

- Development and peer ranges match for Core `^3.1.0` and Router `^0.2.0`.
  The development build uses the Vite plugin `^2.0.1`.
- Repository-local minimum Node.js version: `>=22`
- Maintainer default may stay on Node.js 22 through `.nvmrc`
- Local quality gates must include linting, formatting, type checking, and
  Vitest
- Browser verification must be available through Playwright
- Hosted CI and release jobs pin `ubuntu-24.04`, which supports the installed
  Playwright browser-dependency installer. Review support before updating it.

## Edge Cases

- Unknown documentation paths must resolve through an explicit not-found route.
- The router bootstrap must wait until the app outlet exists before starting.
- Route links must stay compatible with a configured Vite `BASE_URL`.

## Validation or Acceptance Criteria

- Vitest checks the public catalog, package-only projection and article links.
- Playwright checks category membership and links on `/packages`.
- Vitest covers standalone presentation wiring and host-owned embedded boot.
- Playwright follows the API link to Routing and verifies the mounted content
  and title at the route-change event.
- `npm run check` passes locally
- `npm run test:e2e` passes locally when Playwright Chromium is installed
- CI runs the quality gate on Node.js 22 and 24
