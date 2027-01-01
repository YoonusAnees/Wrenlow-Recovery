import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Shared Footer", () => {

  test("displays the Footer and navigation links", async ({ page }) => {

    await page.goto("/");

    const footer = page.getByRole("contentinfo");

    await expect(footer).toBeVisible();

    await expect(
      footer.getByRole("link", {
        name: "Wrenlow Recovery home",
      })
    ).toBeVisible();

    const navigation = footer.getByRole("navigation", {
      name: "Footer navigation",
    });

    await expect(
      navigation.getByRole("link", { name: "Home" })
    ).toHaveAttribute("href", "/");

   await expect(
  navigation.getByRole("link", { name: "Services" })
).toHaveAttribute("href", /^\/services\/?$/);

  });

  test("navigates to a service through the Footer", async ({ page }) => {

    await page.goto("/");

    const serviceNavigation = page
      .getByRole("contentinfo")
      .getByRole("navigation", {
        name: "Footer services",
      });

    await serviceNavigation.getByRole("link", {
      name: "Roadside breakdown recovery",
    }).click();

    await expect(page).toHaveURL(
      /\/services\/roadside-breakdown-recovery\/?$/
    );

    await expect(
      page.getByRole("contentinfo")
    ).toBeVisible();

  });

  test("has no detectable mobile Footer accessibility violations", async ({ page }) => {

    await page.setViewportSize({
      width: 375,
      height: 812,
    });

    await page.goto("/");

    await expect(
      page.getByRole("contentinfo")
    ).toBeVisible();

    const results = await new AxeBuilder({ page })
      .include("body > footer")
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
      ])
      .analyze();

    expect(results.violations).toEqual([]);

  });

});