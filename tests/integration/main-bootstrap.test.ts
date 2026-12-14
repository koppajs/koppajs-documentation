import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type RouterCtorOptions = {
  outlet: HTMLElement;
  root: Document;
  presentation: { waitUntilReady: typeof whenComponentTreeReady };
  routes: Array<{
    path: string;
    componentTag?: string;
  }>;
};

const outlet = {} as HTMLElement;
const currentRoute = {
  path: "/overview",
  fullPath: "/overview",
};

const { core, take, routerCtor, routerInit, whenComponentTreeReady } =
  vi.hoisted(() => {
    const take = vi.fn();
    const core = Object.assign(vi.fn(), { take });
    const routerInit = vi.fn();
    const whenComponentTreeReady = vi.fn();
    const routerCtor = vi.fn(function RouterCtor(options: RouterCtorOptions) {
      void options;

      return {
        getCurrentRoute: () => currentRoute,
        init: routerInit,
      };
    });

    return {
      core,
      take,
      routerCtor,
      routerInit,
      whenComponentTreeReady,
    };
  });

vi.mock("@koppajs/koppajs-core", () => ({
  Core: core,
  whenComponentTreeReady,
}));

vi.mock("@koppajs/koppajs-router", () => ({
  KoppajsRouter: routerCtor,
}));

describe("main bootstrap", () => {
  const querySelector = vi.fn((selector: string) =>
    selector === "#app-outlet" ? outlet : null,
  );
  const requestAnimationFrame = vi.fn();
  const addEventListener = vi.fn();

  beforeEach(() => {
    querySelector.mockImplementation((selector: string) =>
      selector === "#app-outlet" ? outlet : null,
    );
    requestAnimationFrame.mockReset();
    addEventListener.mockReset();

    vi.stubGlobal("document", {
      documentElement: {
        lang: "en",
      },
      querySelector,
      title: "",
    } as unknown as Document);
    vi.stubGlobal("window", {
      addEventListener,
      requestAnimationFrame,
    } as unknown as Window);
  });

  afterEach(() => {
    core.mockClear();
    take.mockClear();
    routerCtor.mockClear();
    routerInit.mockClear();
    vi.resetModules();
    vi.unstubAllGlobals();
  });

  it("leaves runtime and presentation ownership to the embedding host", async () => {
    const { registerDocumentation, createDocumentationRoutes } =
      await import("../../src/integration");
    registerDocumentation();
    expect(
      createDocumentationRoutes({ basePath: "/docs", includeFallback: false }),
    ).toContainEqual(expect.objectContaining({ path: "/docs/routing" }));
    expect(take).toHaveBeenCalledTimes(3);
    expect(core).not.toHaveBeenCalled();
    expect(routerCtor).not.toHaveBeenCalled();
  });

  it("registers the standalone shell and generic documentation components, then boots the router", async () => {
    await import("../../src/main");

    expect(take).toHaveBeenCalledTimes(4);
    expect(take).toHaveBeenCalledWith(
      expect.anything(),
      "documentation-standalone-shell",
    );
    expect(take).toHaveBeenCalledWith(
      expect.anything(),
      "documentation-layout",
    );
    expect(take).toHaveBeenCalledWith(expect.anything(), "documentation-page");
    expect(take).toHaveBeenCalledWith(
      expect.anything(),
      "documentation-not-found-page",
    );
    expect(core).toHaveBeenCalledTimes(1);

    expect(routerCtor).toHaveBeenCalledTimes(1);
    const [routerOptions] = routerCtor.mock.calls[0] ?? [];

    expect(routerOptions?.presentation.waitUntilReady).toBe(
      whenComponentTreeReady,
    );
    expect(routerOptions?.routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          path: "/",
          redirectTo: { name: "documentation-overview" },
        }),
        expect.objectContaining({
          path: "/overview",
          componentTag: "documentation-page",
        }),
        expect.objectContaining({
          path: "/core-concepts/lifecycle",
          componentTag: "documentation-page",
        }),
        expect.objectContaining({
          path: "*",
          componentTag: "documentation-not-found-page",
        }),
      ]),
    );

    expect(routerInit).toHaveBeenCalledTimes(1);
  });
});
