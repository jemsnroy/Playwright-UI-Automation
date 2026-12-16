import { test, expect, Locator } from '@playwright/test';


test('Verify bootstrap dropdown', async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");

    await page.getByRole("button", { name: "Login" }).click();

    await page.waitForTimeout(5000);

    await page.getByRole("link", { name: "PIM" }).click();

    await page.waitForTimeout(5000);

    await expect(page.locator("//label[contains(text(),'Job')]")).toBeVisible();

    await page.locator("form i").nth(2).click();
    await page.waitForTimeout(5000);

    const jobLocator: Locator = page.locator("div[role='option']");
    const countLocators: number = await jobLocator.count();

    console.log("Count:", countLocators);

    let textArray: string[] = await jobLocator.allInnerTexts();

    for (let text of textArray) {
        console.log("Option:", text)
    }

    /* //WAY1 : USING traditional for loop

    for (let i = 0; i < countLocators; i++) {

        const text: string = await jobLocator.nth(i).innerText();
        
        if (text === 'Automaton Tester') { 
           await jobLocator.nth(i).click();
            break;
        }
    }
    */

    // WAY2 : USING for of loop.
    let jobLocators: Locator[] = await jobLocator.all();

    for (let locator of jobLocators) {

        const text: string|null = await locator.textContent();

        if (text === 'Automaton Tester') {
            await locator.click();
            break;
        }
    }

});