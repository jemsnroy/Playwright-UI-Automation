import { test, expect, Locator } from "@playwright/test";


test("Verify xpath locator", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    await expect(page.locator("xpath=//*[@class='header-logo']")).toBeVisible();


    const topMenu: Locator = page.locator("//*[@class='top-menu']/li/a[normalize-space(text())]")

    const topMenuCount: number = await topMenu.count();

    expect(topMenuCount).toBeGreaterThan(0);

    // console.log(await topMenu.textContent()) -- will throw a strict mode violation error as of text content method will work specific element not with geoup of element. 

    console.log("option first", await topMenu.first().textContent());
    console.log("option last", await topMenu.last().textContent());
    console.log("option index", await topMenu.nth(0).textContent());


    let itemsText: String[] = await topMenu.allTextContents();

    console.log("All label in form of array",itemsText)

    for (let itemText of itemsText) {

        console.log("Item label:",itemText)
     }
})

