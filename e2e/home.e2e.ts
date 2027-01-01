import { test, expect } from "@playwright/test";

test.describe("Homepage Structure", () => {
  test("renders exactly one primary heading", async ({ page }) => {
    await page.goto("/");

    const heading = page
      .getByRole("main")
      .getByRole("heading", { level: 1 });

    await expect(heading).toHaveCount(1);
    await expect(heading).toBeVisible();
  });

  test("renders all six homepage sections", async ({ page }) => {
    await page.goto("/");

    const main = page.getByRole("main");

    const sections = [
      "Vehicle recovery when you need it",
      "Recovery service information",
      "Our recovery services",
      "How recovery works",
      "Why choose Wrenlow Recovery?",
      "Find the right recovery service",
    ];

    for (const name of sections) {
      await expect(
        main.getByRole("region", {
          name,
          exact: true,
        })
      ).toBeVisible();
    }
  });
});