import { expect, test } from "@playwright/test";

test("renders the docs shell and navigates through the 0.0.5 route structure", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Start here after the product overview: package map, learning paths, runtime model, and technical documentation routes.",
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
