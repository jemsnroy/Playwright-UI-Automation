import { test, expect, Locator } from "@playwright/test";

//This approach is for useful when you want to search for a product and verify the results
test("search test for laptop", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForLoadState("domcontentloaded");


    const serchbox: Locator = page.locator("input#small-searchterms");
    await serchbox.fill("laptop");
    await page.getByRole("button", { name: "Search" }).click();


    const productList: Locator = page.locator("h2.product-title");
    await expect(productList.nth(0)).toContainText("Laptop", { ignoreCase: false });
})

//When we have list of items, we need to use parameterization to test multiple search items.

//WAY1:

const searchItems = ["laptop", "Gift Card", "smartphone", "monitor"];


test.describe("WAY1: Search tests for multiple items", () => {
    for (const item of searchItems) {

        test(`search test for ${item}`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/");
            await page.waitForLoadState("domcontentloaded");

            const serchbox: Locator = page.locator("input#small-searchterms");
            await serchbox.fill(item);
            await page.getByRole("button", { name: "Search" }).click();

            const productList: Locator = page.locator("h2.product-title");
            await expect(productList.first()).toContainText(item, { ignoreCase: true });
        })
    }
});


//WAY2: Using forEach function for parameterization:
test.describe("WAY2: Search tests for multiple items", () => {

    searchItems.forEach((item) => {

        test(`search test for ${item}`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/");
            await page.waitForLoadState("domcontentloaded");

            const serchbox: Locator = page.locator("input#small-searchterms");
            await serchbox.fill(item);
            await page.getByRole("button", { name: "Search" }).click();

            const productList: Locator = page.locator("h2.product-title");
            await expect(productList.first()).toContainText(item, { ignoreCase: true });
        })

    });
});


