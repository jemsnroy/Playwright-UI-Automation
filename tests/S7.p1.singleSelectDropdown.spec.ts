import { test, expect, Locator } from "@playwright/test";


test("Verify single option selection from the dropdown", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");


    // 1: select option from the dropdown: 4 ways to select an option from the dropdown.

    await page.locator("css=#country").selectOption('United Kingdom'); // using visible text.
    // await page.locator("css=#country").selectOption({ value: 'germany' }); // using value attributes.
    // await page.locator("css=#country").selectOption({ label: 'France' }); // using label, here label is nothing but a visible text.
    // await page.locator("css=#country").selectOption({ index: 5 }); // using specifying the index.

    await page.waitForTimeout(5000)


    // 2: Check the count of the options present under the dropdown:
    const options: Locator = page.locator("css=#country>option");

    const countOption: number = await options.count();
    expect(countOption).toBe(10);
    await expect(options).toHaveCount(10);  //Web-first assertion for the count of options


    // 3: Let's verify a specific options is present or not:
    const optionsText: string[] = (await options.allTextContents()).map(text => text.trim());
    console.log(optionsText);

    expect(optionsText).toContain("Japan");
    await expect(options.filter({ hasText: "Japan" })).toHaveCount(1);  //Web-first assertion for the presence of specific option

    // 4: Print all the options from the dropdown in the Text format (Not in Array format):
    for (const optionText of optionsText) {
        console.log("DD option: ", optionText);
    }
})
