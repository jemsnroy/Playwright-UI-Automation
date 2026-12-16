import { test, expect, Locator, Page } from '@playwright/test';

test('verify popUp test', async ({ page }) => {

    page.goto("https://testautomationpractice.blogspot.com/");
    page.waitForURL("**\/testautomationpractice.blogspot.com/");

    const locatorPopUp: Locator = page.getByRole("button", { name: 'Popup' });
    // locatorPopUp.click();
    // await page.waitForEvent('popup');

    const [childPage] = await Promise.all([page.waitForEvent('popup'), locatorPopUp.click()]);
    await childPage.waitForLoadState("load");

    const openPages: Page[] = page.context().pages();
    const countWindow: number = openPages.length;
    console.log("total Window count:", countWindow);

    console.log("pageParent", openPages[0].url());
    console.log("pageChild1", openPages[1].url());
    console.log("pageChild2", openPages[2].url());

    for (let page of openPages) {
        const pageTitle: string = await page.title();
        if (pageTitle.includes('Playwright')) {
            await page.locator(".getStarted_Sjon").click();
            await page.close();
        }
    }
});