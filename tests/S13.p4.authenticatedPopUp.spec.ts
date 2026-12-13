import { test, expect, Locator, BrowserContext, Page, firefox } from '@playwright/test';

test('verify authentication popup test injecting username and pass directly in url', async ({ page }) => {


    page.context().setHTTPCredentials({ username: "admin", password: "admin" });

    // page.goto('https://the-internet.herokuapp.com/basic_auth');
    page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth');

    page.waitForLoadState();

    const validateLocator: Locator = page.locator('.example');
    await expect(validateLocator).toBeVisible();
    console.log("text:", await validateLocator.innerText());
});

test('verify authentication popup test using httpCredentials method', async ({ browser }) => {

    /* const context: BrowserContext = await browser.newContext({
         httpCredentials: {
             username: "admin",
             password: "admin",
         }
     })
     // or //    
     */

    const context: BrowserContext = await browser.newContext();
    await context.setHTTPCredentials({ username: "admin", password: "admin" });

    const page: Page = await context.newPage();

    page.goto('https://the-internet.herokuapp.com/basic_auth');
    page.waitForLoadState();

    const validateLocator: Locator = page.locator('.example');
    await expect(validateLocator).toBeVisible();
    console.log("text:", await validateLocator.innerText());
});