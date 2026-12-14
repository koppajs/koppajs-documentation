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
- Standalone boot passes Core's `whenComponentTreeReady` to the router as
  `presentation.waitUntilReady`. The router applies metadata and notifies
  listeners only after the nested documentation layout mounts.
- Embedded exports keep their entry points and route options. Registering
  documentation does not boot Core or configure a router for the host.
- The website must explain the roles of `@koppajs/koppajs-core`,
  `@koppajs/koppajs-vite-plugin`, and `@koppajs/koppajs-router` without
  duplicating package-local release or implementation contracts verbatim.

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

- Vitest covers standalone presentation wiring and host-owned embedded boot.
- Playwright follows the API link to Routing and verifies the mounted content
  and title at the route-change event.
- `npm run check` passes locally
- `npm run test:e2e` passes locally when Playwright Chromium is installed
- CI runs the quality gate on Node.js 22 and 24
