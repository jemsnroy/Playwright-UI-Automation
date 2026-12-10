import { test, expect, Locator } from '@playwright/test';

test('Verify autosuggested dropdown', async ({ page }) => {
    await page.goto("https://www.amazon.ca/");
    await page.waitForTimeout(2000);

    //Validation 1: GET ALL SUGGESTED OPTIONS FROM THE DROPDOWN:

    //STEP1: To get auto suggested options we first need to enter some text.
    const inputText = 'smart'
    await page.locator("css=#twotabsearchtextbox").fill(inputText);
    await page.waitForTimeout(2000);  // For auto suggested dropdown we always need to put some explicite wait
    // beacuse it will fetch the options from the server.

    const locators: Locator = page.locator('xpath=//*[contains(@aria-label,"smart")]');
    const optionCount: number = await locators.count();
    console.log("optionCount:", optionCount);

    console.log("optionText:");
    for (let i = 0; i < optionCount; i++) {
        const text: string | null = await locators.nth(i).getAttribute("aria-label");
        console.log(text);

        if (text==="smart tv") {
            locators.nth(i).click();
            break;
        }
    }
    for (let i = 0; i < optionCount; i++) {
        if (await locators.nth(i).getAttribute("aria-label") === "smart tv") {
            locators.nth(i).click();
            break;
        }
    }

    await page.waitForTimeout(5000);
});