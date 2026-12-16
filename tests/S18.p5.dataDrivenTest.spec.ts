import { test, expect, Page } from '@playwright/test';
import { getTestDataFromXLSX } from '../utils/readers/readerXLSX.util'; // Import the function to read test data from CSV

const testData = getTestDataFromXLSX('dataList.xlsx','LOWER_ENV', 'DataSet3');

    test(`login with ${testData.email} and ${testData.status}`, async ({ page }) => {
        await loginToDemoApp(testData.email, testData.password, testData.status, page);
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