import { test, expect, Locator } from '@playwright/test';

test('Verify pagination table', async ({ page }) => {

    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");

    const locatorNext: Locator = page.locator("[aria-label='Next']");
    await expect(locatorNext).toBeVisible();

    const locatorTable: Locator = page.locator("table#example tbody");

    const locatorRow: Locator[] = await locatorTable.locator("tr").all();

    // 1. Read all the data from locatorTable.

    let hasAnotherPage = true;
    while (hasAnotherPage) {
        if (await locatorNext.isEnabled()) {
            for (let locatRow of locatorRow) {
                const textRow: string[] = await locatRow.locator("td").allInnerTexts();
                console.log(textRow.join("\t"));
            }
            await locatorNext.click();
            await page.waitForTimeout(2000);
        } else {
            for (let locatRow of locatorRow) {
                const textRow: string[] = await locatRow.locator("td").allInnerTexts();
                console.log(textRow.join("\t"));
            }
            hasAnotherPage = false;
        }
    }

    await page.getByLabel("First").click();
    await page.waitForTimeout(2000);

    // 2. Filter the 25 entries per page and verify the result is matching.
    const filterValue: number = 25;


    const locatorEntriesSelect: Locator = page.locator('select.dt-input');
    locatorEntriesSelect.selectOption(filterValue.toString());
    await page.waitForTimeout(2000);

    const countRow: number = await locatorTable.locator("tr").count();
    expect(countRow).toBe(filterValue);
    console.log("new count: ", countRow);

    //3. Search with any available value and verify the table.
    const textSearch: string = await locatorTable.locator("tr").nth(14).locator("td").nth(0).innerText();
    const locatorSearch: Locator = page.locator('input.dt-input');

    //WAY1:
    await locatorSearch.fill(textSearch);
    console.log("entered text: ", textSearch);
    await page.waitForTimeout(2000);

    const countRowNew: number = await locatorTable.locator("tr").count();
    expect(countRowNew).toBeGreaterThan(0);
    console.log("searched entry: ", await locatorTable.locator("tr").innerText());

    //WAY2:
    await locatorSearch.clear();
    const text: string = 'Suki Burks';
    await locatorSearch.fill(text);

    if (locatorRow.length > 0) { 
        for (let textRow of locatorRow) { 
            const textofRow: string = await textRow.innerText();
            if (textofRow?.includes(text)) {                         // .includes() method.
                console.log("Filter is working properly.");
                break;
            } else { 
                console.log("Filter is not working.")
            }
        }
    }

});