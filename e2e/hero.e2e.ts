import { test, expect } from "@playwright/test";

test.describe("Homepage Hero", () => {

  test("navigates to breakdown recovery through the primary CTA", async ({
    page,
  }) => {
    await page.goto("/");

    const hero = page.getByRole("region", {
      name: "Vehicle recovery when you need it",
    });

    await hero.getByRole("link", {
      name: "Breakdown recovery",
      exact: true,
    }).click();

    await expect(page).toHaveURL(
      /\/services\/roadside-breakdown-recovery\/?$/
    );
  });

  test("navigates to services through the secondary CTA", async ({
    page,
  }) => {
    await page.goto("/");

    const hero = page.getByRole("region", {
      name: "Vehicle recovery when you need it",
    });

    await hero.getByRole("link", {
      name: "Explore all services",
    }).click();

    await expect(page).toHaveURL(
      /\/services\/?$/
    );
  });

  test("loads hero content and imagery without mobile overflow", async ({
    page,
  }) => {
    await page.setViewportSize({
      width: 375,
      height: 812,
    });

    await page.goto("/");

    const hero = page.getByRole("region", {
      name: "Vehicle recovery when you need it",
    });

    await expect(
      hero.getByRole("heading", { level: 1 })
    ).toBeVisible();

    const image = hero.getByRole("img", {
      name: "Vehicle recovery truck transporting a car",
    });

    await expect(image).toBeVisible();

    await expect.poll(async () =>
      image.evaluate(
        (element) =>
          (element as HTMLImageElement).naturalWidth
      )
    ).toBeGreaterThan(0);

    await expect.poll(async () =>
      page.evaluate(() =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
      )
    ).toBe(true);
  });

});