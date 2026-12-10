import { test, expect, Locator } from '@playwright/test';


test('Verify duplicate option is present', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const options: Locator = page.locator("css=#colors>option");
    const locatorCount = await options.count();

    const mySet = new Set<string>();

    const duplicate = new Array<string>();

    for (let i = 0; i < locatorCount; i++) {

        const text = (await options.nth(i).innerText()).trim();

        if (mySet.has(text)) {
            duplicate.push(text);
        } else {
            mySet.add(text)
        }
    }
    if (duplicate.length > 0) { 
        console.log("Duplicate options from the dropdown: ", duplicate)
    }
})