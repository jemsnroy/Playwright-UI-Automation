import { test, expect, Locator } from "@playwright/test";

test("Verify multi options selection from the list/ dropdown", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");


    // i : Selection

    // 1: select multiple options from the dropdown: 4 ways to select options from the dropdown.
    // await page.locator("css=#colors").selectOption(['Red', 'Blue', 'Green']);
    // await page.waitForTimeout(5000);

    // 2: using value attributes.
    // await page.locator("css=#colors").selectOption(['red', 'blue', 'green']);
    // await page.waitForTimeout(5000);

    // 3: using label, here label is nothing but a visible text.
    // await page.locator("css=#colors").selectOption([{ label: 'Red' }, { label: 'Blue' }, { label: 'Green' }]);
    // await page.waitForTimeout(5000);

    // 4: using specifying the index.
    await page.locator("css=#colors").selectOption([{ index: 0 }, { index: 1 }, { index: 2 }]);
    await page.waitForTimeout(5000);


    // ii : Count the total options
    const loc: Locator = page.locator("#colors>option");
    console.log("Option count: ", await loc.count());
    expect(await loc.count()).toBe(7);

    // iii : check a specigic option is present in the list or not:
    const optionsText: string[] = (await loc.allTextContents()).map(text => text.trim());
    console.log("Options from the list/ dd: ", optionsText);
    expect(optionsText).toContain("Red");

    // iv : print all the options from the list as a text:
    for (const optionText of optionsText) {
        console.log("Option: ", optionText)
    }
})