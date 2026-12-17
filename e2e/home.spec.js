const { test, expect } = require("@playwright/test");

test("home page shows the message", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).toContainText("Hello DevOps! 2 + 3 = 5");
});