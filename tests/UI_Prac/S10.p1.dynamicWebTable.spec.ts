import { test, expect, Locator } from '@playwright/test';

test("Verify dynamic table", async ({ page }) => {

    await page.goto("https://practice.expandtesting.com/dynamic-table");

    //1. For Chrome process get value of CPU load.
    const tableLocator: Locator = page.locator("table tbody");
    await expect(tableLocator).toBeVisible();

    const rowLocators: Locator[] = await tableLocator.locator("tr").all();

    let cellName: string = '';
    let cellCPU: string = '';
    for (let rowLocator of rowLocators) {

        cellName = await rowLocator.locator("td").nth(0).innerText();
        if (cellName === 'Chrome') {
            console.log("cellName: ", cellName);
            // cellCPU = await rowLocator.locator("td:has-text('%')").innerText();         //"td:has-text('%')" -- purely css line.
            // cellCPU = await rowLocator.locator("td", { hasText: '%' }).innerText();  //{ hasText: '%' } --built-in from playwright.
            cellCPU = await rowLocator.locator("td").filter({ hasText: '%' }).innerText();
            break;
        }
    }

    console.log("Value of CPU: ", cellCPU);

    const actValue: string = cellName + " CPU: " + cellCPU;

    //2. Compare it with value in the yellow lable:
    const labelLocator: Locator = page.locator("#chrome-cpu");
    const expValue: string = await labelLocator.innerText();
    expect(expValue).toContain(actValue);
    console.log("actValue: ", actValue);
    console.log("expValue: ", expValue); 
});