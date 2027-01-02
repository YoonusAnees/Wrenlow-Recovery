import { test, expect } from "@playwright/test";

test.describe("Services Page", () => {

  test("displays the services heading and all catalogue services", async ({
    page,
  }) => {
    await page.goto("/services/");

    const main = page.getByRole("main");

    await expect(
      main.getByRole("heading", { level: 1 })
    ).toHaveCount(1);

    await expect(
      main.getByRole("heading", {
        level: 1,
        name: "Our recovery services",
      })
    ).toBeVisible();

    const results = main.getByRole("region", {
      name: "Available recovery services",
    });

    await expect(
      results.getByRole("article")
    ).toHaveCount(12);

    await expect(
      results.getByText("12 services", {
        exact: true,
      })
    ).toBeVisible();
  });

  test("navigates to an individual service detail page", async ({
    page,
  }) => {
    await page.goto("/services/");

    const results = page.getByRole("region", {
      name: "Available recovery services",
    });

    await results.getByRole("link", {
      name: /^View service: Roadside breakdown recovery$/i,
    }).click();

    await expect(page).toHaveURL(
      /\/services\/roadside-breakdown-recovery\/?$/
    );

    await expect(
      page.getByRole("main").getByRole("heading", {
        level: 1,
      })
    ).toHaveText(/Roadside breakdown recovery/i);
  });

  test("provides breadcrumb navigation back to the homepage", async ({
    page,
  }) => {
    await page.goto("/services/");

    const breadcrumb = page.getByRole("navigation", {
      name: "Breadcrumb",
    });

    await expect(breadcrumb).toBeVisible();

    await expect(
      breadcrumb.getByText("Services", {
        exact: true,
      })
    ).toHaveAttribute("aria-current", "page");

    await breadcrumb.getByRole("link", {
      name: "Home",
      exact: true,
    }).click();

    await expect(page).toHaveURL(
      new URL("/", page.url()).href
    );
  });

});