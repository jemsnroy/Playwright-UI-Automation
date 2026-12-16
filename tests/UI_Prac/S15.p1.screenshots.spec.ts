import { test, expect } from "@playwright/test";

test("verify screenshot feature", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  // Page screenshot:
  await page.screenshot({ path: "tests/demo.screenshots/homePage.png" });

  // Save the image with timestamp:
  const timestamp: number = Date.now();
  await page.screenshot({
    path: "tests/demo.screenshots/homePage" + timestamp + ".png",
  });

  // Take a full page screenshot:
  await page.screenshot({
    path: "tests/demo.screenshots/homePage" + timestamp + ".png",
    fullPage: true,
  });

  // Take a locator screenshot:
  await page.locator("[alt='Tricentis Demo Web Shop']").screenshot({
    path: "tests/demo.screenshots/logo" + timestamp + ".png",
  });
    
});
