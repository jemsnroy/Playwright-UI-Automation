import { test, expect, Locator, Page } from "@playwright/test";


const loginCreds: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invalidUser@example.com", "password2", "invalid"],
    ["validUser@example.com", "password3", "invalid"],
    ["", "", "invalid"]
];


test.describe("Login Tests", () => {

    // WAY1: Using for...of loop for parameterization
  /*  for (const [email, password, status] of loginCreds) {

        test(`login with ${email} and ${status}`, async ({ page }) => {
            await loginToDemoApp(email, password, status, page);
        })
    }*/

    // WAY2: Using forEach loop for parameterization
    loginCreds.forEach(([email, password, status]) => {
    test(`login with ${email} and ${status}`, async ({ page }) => {
        await loginToDemoApp(email, password, status, page);
    });
});
});


async function loginToDemoApp(email: string, password: string, status: string, page: Page) {

    await page.goto("https://demowebshop.tricentis.com/login");
    await page.waitForLoadState("domcontentloaded");

    await page.getByRole("link", { name: "Log in" }).click();
    await page.getByRole("textbox", { name: "Email:" }).fill(email);
    await page.getByRole("textbox", { name: "Password:" }).fill(password);
    await page.getByRole("button", { name: "Log in" }).click();

    if (status === "valid") {
        await expect(page.getByRole("link", { name: "Log out" }), "Expected Log out link to be visible for valid login").toBeVisible();
    } else {
        await expect(page.getByRole("link", { name: "Log in" }), "Expected Log in link to be visible for invalid login").toBeVisible();
    }
}