import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Desktop Navbar", () => {

  test("displays the correct active navigation links", async ({ page }) => {

    await page.goto("/");

    const header = page.getByRole("banner");

    const navigation = header.getByRole("navigation", {
      name: "Primary navigation",
    });

    await expect(
      header.getByRole("link", {
        name: "Wrenlow Recovery home",
      })
    ).toBeVisible();

    await expect(
      navigation.getByRole("link", { name: "Home" })
    ).toHaveAttribute("aria-current", "page");

    await navigation
      .getByRole("link", { name: "Services" })
      .click();

    await expect(page).toHaveURL(/\/services\/?$/);

    await expect(
      navigation.getByRole("link", { name: "Services" })
    ).toHaveAttribute("aria-current", "page");

  });

  test("keeps Services active on service detail pages", async ({ page }) => {

    await page.goto("/services/jump-start");

    const navigation = page
      .getByRole("banner")
      .getByRole("navigation", {
        name: "Primary navigation",
      });

    await expect(
      navigation.getByRole("link", { name: "Services" })
    ).toHaveAttribute("aria-current", "location");

  });

  test("has no detectable desktop Navbar accessibility violations", async ({ page }) => {

    await page.goto("/");

    const results = await new AxeBuilder({ page })
      .include("body > header")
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

test.describe("Mobile Navbar", () => {

  test.use({
    viewport: {
      width: 375,
      height: 812,
    },
  });

  test("opens and closes the mobile menu", async ({ page }) => {

    await page.goto("/");

    const header = page.getByRole("banner");

    const toggle = header.getByRole("button", {
      name: /^(Menu|Close)$/,
    });

    const navigation = header.getByRole("navigation", {
      name: "Primary navigation",
    });

    await expect(toggle)
      .toHaveAttribute("aria-expanded", "false");

    await expect(navigation).toHaveCount(0);

    await toggle.click();

    await expect(toggle)
      .toHaveAttribute("aria-expanded", "true");

    await expect(navigation).toBeVisible();

    await toggle.click();

    await expect(toggle)
      .toHaveAttribute("aria-expanded", "false");

    await expect(navigation).toHaveCount(0);

  });

  test("closes the menu after selecting a navigation link", async ({ page }) => {

    await page.goto("/");

    const header = page.getByRole("banner");

    const toggle = header.getByRole("button", {
      name: /^(Menu|Close)$/,
    });

    await toggle.click();

    await header
      .getByRole("navigation", {
        name: "Primary navigation",
      })
      .getByRole("link", { name: "Services" })
      .click();

    await expect(page).toHaveURL(/\/services\/?$/);

    await expect(toggle)
      .toHaveAttribute("aria-expanded", "false");

  });

  test("supports keyboard navigation and Escape", async ({ page }) => {

    await page.goto("/");

    const header = page.getByRole("banner");

    const toggle = header.getByRole("button", {
      name: /^(Menu|Close)$/,
    });

    await toggle.focus();

    await page.keyboard.press("Enter");

    await expect(toggle)
      .toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Tab");

    await expect(
      header.getByRole("link", { name: "Home", exact: true })
    ).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(toggle)
      .toHaveAttribute("aria-expanded", "false");

    await expect(toggle).toBeFocused();

    await expect(
      header.getByRole("navigation", {
        name: "Primary navigation",
      })
    ).toHaveCount(0);

  });

  test("closes the menu when switching to desktop", async ({ page }) => {

    await page.goto("/");

    const header = page.getByRole("banner");

    const toggle = header.getByRole("button", {
      name: /^(Menu|Close)$/,
    });

    await toggle.click();

    await expect(toggle)
      .toHaveAttribute("aria-expanded", "true");

    await page.setViewportSize({
      width: 1280,
      height: 800,
    });

    await expect(
      header.getByRole("navigation", {
        name: "Primary navigation",
      })
    ).toBeVisible();

    await expect(
      header.locator("button[aria-controls]")
    ).toHaveAttribute("aria-expanded", "false");

    await page.setViewportSize({
      width: 375,
      height: 812,
    });

    await expect(toggle)
      .toHaveAttribute("aria-expanded", "false");

  });

  test("has no detectable mobile Navbar accessibility violations", async ({ page }) => {

    await page.goto("/");

    const header = page.getByRole("banner");

    await header
      .getByRole("button", { name: "Menu", exact: true })
      .click();

    await expect(
      header.getByRole("navigation", {
        name: "Primary navigation",
      })
    ).toBeVisible();

    const results = await new AxeBuilder({ page })
      .include("body > header")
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