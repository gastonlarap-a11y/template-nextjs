import { expect, test } from "@playwright/test";

test("home page renders the hydrated welcome status", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Infrastructure ready" }),
  ).toBeVisible();

  // Values prefetched on the server and hydrated by TanStack Query.
  await expect(page.getByText("development", { exact: true })).toBeVisible();
  await expect(page.getByText("http://localhost:4000")).toBeVisible();

  // Zustand interactivity: the theme label flips when toggling.
  await expect(page.getByText("light", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Toggle theme (Zustand)" }).click();
  await expect(page.getByText("dark", { exact: true })).toBeVisible();
});
