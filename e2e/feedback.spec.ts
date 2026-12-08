import { expect, test } from "@playwright/test";

test("feedback form validates inline and submits through the server action", async ({
  page,
}) => {
  await page.goto("/feedback");

  const email = page.getByLabel("Email");
  const message = page.getByLabel("Message");

  // Inline validation on blur, without losing focus order.
  await email.fill("not-an-email");
  await email.blur();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();

  // Happy path exercises the real server action (async server code is
  // covered here because Vitest cannot run it).
  await email.fill("ada@example.com");
  await message.fill("This template is looking great!");
  await page.getByRole("button", { name: "Send feedback" }).click();

  await expect(page.getByRole("status")).toHaveText(
    "Thanks! Your feedback was sent.",
  );
});
