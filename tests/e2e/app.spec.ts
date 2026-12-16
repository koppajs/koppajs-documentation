import { expect, test } from "@playwright/test";

test("renders the docs shell and navigates through the public guides", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Build a KoppaJS app, follow a component from source to the DOM and choose packages for routing or UI5 Web Components.",
  );

  await expect(page).toHaveURL(/\/overview$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Understand how KoppaJS works before you wire an app.",
    }),
  ).toBeVisible();
  await expect(page.getByLabel("Documentation navigation")).toBeVisible();
  const [htmlWidth, htmlScrollWidth, docsGridBox] = await Promise.all([
    page.evaluate(() => document.documentElement.clientWidth),
    page.evaluate(() => document.documentElement.scrollWidth),
    page.locator(".documentation-shell__grid").boundingBox(),
  ]);

  expect(docsGridBox).not.toBeNull();
  expect(docsGridBox!.width).toBeLessThanOrEqual(htmlWidth + 1);
  expect(htmlScrollWidth).toBeLessThanOrEqual(htmlWidth + 1);

  await page
    .getByLabel("Documentation navigation")
    .getByRole("link", { name: "Getting Started" })
    .click();

  await expect(page).toHaveURL(/\/getting-started$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "From an empty directory to a readable application shell.",
    }),
  ).toBeVisible();

  await page
    .getByLabel("Documentation navigation")
    .getByRole("link", { name: "Installation" })
    .click();

  await expect(page).toHaveURL(/\/getting-started\/installation$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Install the supported baseline without hidden setup.",
    }),
  ).toBeVisible();

  await page
    .getByLabel("Documentation navigation")
    .getByRole("link", { name: "Core Concepts" })
    .click();

  await expect(page).toHaveURL(/\/core-concepts$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "KoppaJS stays understandable when each concept keeps one job.",
    }),
  ).toBeVisible();

  await page
    .getByLabel("Documentation navigation")
    .getByRole("link", { name: "API" })
    .click();

  await expect(page).toHaveURL(/\/api$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Use the API page when you need exact contract language.",
    }),
  ).toBeVisible();

  await expect(page.locator("#tree-readiness")).toContainText(
    "whenComponentTreeReady",
  );
  await page.evaluate(() => {
    window.addEventListener(
      "koppajs-route-change",
      () => {
        const outlet = document.querySelector("#app-outlet");
        const section = outlet?.querySelector("#route-presentation");
        if (section && !outlet?.hasAttribute("aria-busy")) {
          section.setAttribute("data-presented-title", document.title);
        }
      },
      { once: true },
    );
  });
  await page.locator('#tree-readiness a[data-doc-path="/routing"]').click();
  await expect(page).toHaveURL(/\/routing$/);
  await expect(page.locator("#route-presentation")).toHaveAttribute(
    "data-presented-title",
    "KoppaJS Documentation · Routing",
  );
  await expect(page.locator("#router-bootstrap")).toContainText(
    "waitUntilReady: whenComponentTreeReady",
  );
  await expect(page.locator("#app-outlet > documentation-page")).toHaveCount(1);

  await page.goto("/missing-route");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "This documentation route does not exist.",
    }),
  ).toBeVisible();
});

test("balances standalone headings without orphaning the last word", async ({
  page,
}) => {
  await page.goto("/getting-started/first-component");
  const title = page.locator(".docs-page__title");
  await expect(title).toContainText("conceal it.");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1440, 390, 320, 900, 901, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await title.evaluate(
        (el) => el.parentElement!.clientWidth - el.clientWidth,
      ),
    ).toBe(0);
    const orphaned = await page
      .locator(".docs-page__title, .docs-section__title")
      .evaluateAll((headings) => {
        const range = document.createRange();
        return headings.flatMap((heading) => {
          const node = heading.firstChild!;
          const words = Array.from(node.textContent!.matchAll(/\S+/g));
          if (words.length < 2) return [];
          range.setStart(node, words.at(-2)!.index);
          range.setEnd(node, node.textContent!.trimEnd().length);
          const visible = Array.from(range.getClientRects()).filter(
            (rect) => rect.width > 0,
          );
          return visible.length > 1 ? [heading.textContent] : [];
        });
      });
    expect(orphaned, `Isolated ending at ${width}px`).toEqual([]);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
});

for (const width of [390, 1440]) {
  test(`separates package choices from tools and resources at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/overview");
    await expect(
      page.locator("#system-map tbody tr td:first-child"),
    ).toHaveText([
      "@koppajs/koppajs-core",
      "@koppajs/koppajs-vite-plugin",
      "@koppajs/koppajs-router",
      "@koppajs/koppajs-ui5",
    ]);
    await page.locator('#system-map a[data-doc-path="/packages"]').click();
    await expect(page).toHaveURL(/\/packages$/);
    await expect(page.locator("#official-packages h3")).toHaveText([
      "Core",
      "Vite Plugin",
      "Router",
      "UI5 Adapter",
    ]);
    await expect(
      page.locator('#selection a[href^="https://github.com/"]'),
    ).toHaveCount(5);
    await expect(page.locator("#supporting-projects a")).toHaveText([
      "Website on GitHub",
      "Documentation on GitHub",
    ]);
    await expect(page.locator("#supporting-projects code")).toHaveCount(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.getByRole("link", { name: "UI5 Adapter guide" }).click();
    await expect(page).toHaveURL(/\/examples$/);
    await expect(page.locator("#what-to-copy")).toContainText(
      "createKoppajsUi5Module",
    );
  });
}
