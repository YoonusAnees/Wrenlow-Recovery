import { test, expect } from "@playwright/test";

test.describe("Root Layout", () => {
  const routes = [
    "/",
    "/services/",
    "/services/roadside-breakdown-recovery/",
  ];

  for (const route of routes) {
    test(`renders shared landmarks on ${route}`, async ({ page }) => {
      await page.goto(route);

      await expect(
        page.getByRole("banner")
      ).toBeVisible();

      const main = page.getByRole("main");

      await expect(main).toHaveCount(1);

      await expect(main).toBeVisible();

      await expect(main).toHaveAttribute(
        "id",
        "main-content"
      );

      await expect(
        page.getByRole("contentinfo")
      ).toBeVisible();

      await expect(
        page.locator("main")
      ).toHaveCount(1);
    });
  }

  const viewports = [
    {
      name: "desktop",
      width: 1280,
      height: 800,
    },
    {
      name: "mobile",
      width: 375,
      height: 812,
    },
  ];

  for (const viewport of viewports) {
    test(`supports skip navigation on ${viewport.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });

      await page.goto("/");

      const skipLink = page.getByRole("link", {
        name: "Skip to main content",
      });

      await page.keyboard.press("Tab");

      await expect(skipLink).toBeFocused();

      await expect(skipLink).toBeInViewport();

      await page.keyboard.press("Enter");

      await expect(page).toHaveURL(
        /#main-content$/
      );

      await expect(
        page.getByRole("main")
      ).toBeFocused();
    });
  }
});