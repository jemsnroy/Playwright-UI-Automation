import { test, expect, Locator } from "@playwright/test";

// 1. page.getByAltText() to locate an element, usually image, by its text alternative.
// 2. page.getByText() to locate by text content.
// 3. page.getByRole() to locate by explicit and implicit accessibility attributes.
// 4. page.getByLabel() to locate a form control by associated label's text.
// 5. page.getByPlaceholder() to locate an input by placeholder.
// 6. page.getByTitle() to locate an element by its title attribute.
// 7. page.getByTestId() to locate an element based on its data - testid attribute(other attributes can be configured).


test("Verify getByAltText locator", async ({ page }) => {


    await page.goto("https://www.automationexercise.com/");

    // 1. page.getByAltText() to locate an element, usually image, by its text alternative.
    const imageLoc: Locator = page.getByAltText("Website for automation practice");
    await expect(imageLoc).toBeVisible();

    // expect(page.getByAltText("Website for automation practice")).toBeVisible(); --We can write it like this as well.

    await imageLoc.click();
});

test("Verify getByText locator", async ({ page }) => {

    await page.goto("https://www.automationexercise.com/");

    // 2. page.getByText() to locate by text content.

    await expect(page.getByText("Features Items")).toBeVisible(); //with full string

    await expect(page.getByText("Features")).toBeVisible(); //with Substring

    await expect(page.getByText("Features Items", { exact: true })).toBeVisible(); //with exact string

    await expect(page.getByText(/Features\s+Items/i)).toBeVisible(); //with regex
});

test("Verify getByRole locator", async ({ page }) => {

    await page.goto("https://www.automationexercise.com/");

    // 3. page.getByRole() to locate by explicit and implicit accessibility attributes.

    const loginLink: Locator = page.getByRole("link", { name: "Login" });

    await expect(loginLink).toBeVisible(); //with accessible name

    await loginLink.click();

    await expect(page.getByRole("heading", { name: "Login to your account", level: 2 })).toBeVisible(); //With accessible name and level

    await expect(page.getByRole("heading", { name: "Login to your account", exact: true })).toBeVisible(); //With accessible name and exacr string
});

test("Verify getByLabel locator", async ({ page }) => {

    await page.goto("https://www.nopcommerce.com/en/register");

    // 4. page.getByLabel() to locate a form control by associated label's text.

    await page.getByLabel("First name:").fill("Test");
    await page.getByLabel("Last name:").fill("User");
    await page.getByLabel("Email:", { exact: true }).fill("TestUser01@gmail.com");
    await page.getByLabel("Confirm email:", { exact: true }).fill("TestUser01@gmail.com");
    await page.getByLabel("Username:").fill("TestUser01");
    await page.getByRole("button", { name: "Check Availability" }).click();
});

test("Verify getByPlaceholder locator", async ({ page }) => {

    await page.goto("https://www.automationexercise.com/login");

    // 5. page.getByPlaceholder() to locate an input by placeholder.

    await page.getByPlaceholder("Email Address", { exact: true }).first().fill("TestUser01@gmail.com");
    await page.getByPlaceholder("Password").first().fill("TestUser@01");
    await page.getByRole("button", { name: "Login", exact: true }).click();
});




