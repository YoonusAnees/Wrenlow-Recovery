import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Homepage Quality", () => {

  test("provides correct SEO metadata", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(
      "Vehicle Recovery Services | Wrenlow Recovery"
    );

    await expect(
      page.locator('meta[name="description"]')
    ).toHaveAttribute(
      "content",
      "Explore roadside breakdown recovery, accident recovery and vehicle transport. Compare supported vehicles, availability and starting prices."
    );

    await expect(
      page.locator('link[rel="canonical"]')
    ).toHaveAttribute(
      "href",
      /^https:\/\/wrenlow-recovery\.wrenlow\.workers\.dev\/?$/
    );
  });

  test("provides correct social sharing metadata", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.locator('meta[property="og:title"]')
    ).toHaveAttribute(
      "content",
      "Vehicle Recovery Services | Wrenlow Recovery"
    );

    await expect(
      page.locator('meta[property="og:image"]')
    ).toHaveAttribute(
      "content",
      "https://wrenlow-recovery.wrenlow.workers.dev/images/home/recovery-truck.webp"
    );

    await expect(
      page.locator('meta[name="twitter:card"]')
    ).toHaveAttribute(
      "content",
      "summary_large_image"
    );
  });

  const viewports = [
    {
      name: "desktop",
      width: 1440,
      height: 900,
    },
    {
      name: "mobile",
      width: 375,
      height: 812,
    },
  ];

  for (const viewport of viewports) {
    test(`has no detectable homepage accessibility violations on ${viewport.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });

      await page.goto("/");

      await expect(
        page.getByRole("main")
      ).toBeVisible();

      const results = await new AxeBuilder({ page })
        .withTags([
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
        ])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  }

});