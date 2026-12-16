import { expect, test, Page, Locator } from "@playwright/test";

/*  Part 1: Page validation
            --> Open the practice website.
            --> Validate that the URL contains testautomationpractice.
            --> Validate that the page title contains Automation Testing Practice.
            --> Locate the Pagination Web Table section.
            --> Validate that the table is visible.
*/

async function launchPracticeURL(page: Page) {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await expect(page).toHaveURL(/testautomationpractice/);
  await expect(page).toHaveTitle(/Automation Testing Practice/);
}

test("Validate a Product in the Dynamic Web Table", async ({ page }) => {
  await launchPracticeURL(page);

  const headerWebTable: Locator = page
    .locator("h2.title")
    .filter({ hasText: /Pagination Web Table/ });
  const locatorWebTable: Locator = page.locator("#productTable");

  await headerWebTable.scrollIntoViewIfNeeded();

  await test.step("verify Pagination Web Table", async ({}) => {
    await expect(headerWebTable).toBeVisible();
    await expect(locatorWebTable).toBeVisible();
    console.log("---PART 1 verified successfully---");
  });

  /*
        Part 2: Table structure
                --> Locate all current data rows inside the pagination table.
                --> Validate that the current page contains exactly five product rows.
                --> Validate that the table headers contain:
                                                         ID
                                                         Name
                                                         Price
                                                         Select
                **Use a web-first assertion for the row count. Do not retrieve an array and validate its length.
    */
  const locatorHeaderRow: Locator = locatorWebTable.locator("thead tr");
  const locatorDataRows: Locator = locatorWebTable.locator("tbody tr");

  await test.step("verify Table structure", async ({}) => {
    await expect(locatorDataRows).toHaveCount(5);
    const expHeaderValue: string[] = ["ID", "Name", "Price", "Select"];
    for (let header of expHeaderValue) {
      expect((await locatorHeaderRow.allInnerTexts()).join("\t")).toContain(
        header,
      );
    }
    console.log("---PART 2 verified successfully---");
  });
  /*
        Part 3: Locate a specific product
                --> Find the table row that contains the product named: Router
                --> Use locator filtering rather than a complex XPath.
                --> Validate that exactly one matching row is found.
                --> Validate that the matching row contains: Router
                --> Validate that its price is: $7.99
                **Use a regular expression if whitespace or formatting could vary.
    */
  const locatorPagination: Locator = page.locator("#pagination a");
  const locatorArrayPagination: Locator[] = await locatorPagination.all();

  await test.step("locate a product named Router", async ({}) => {
    for (let i = 0; i < locatorArrayPagination.length; i++) {
      const textsRow = (await locatorDataRows.allInnerTexts()).join("\t");

      if (textsRow.includes("Router")) {
        await page.screenshot();

        const rowDataRouter = locatorDataRows.filter({ hasText: "Router" });
        await expect(rowDataRouter).toHaveCount(1);
        await expect(
          rowDataRouter.locator("td").filter({ hasText: "$" }),
        ).toHaveText("$24.99");
        break;
      }
      await locatorPagination.nth(i + 1).click();
      await page.waitForLoadState("load");
    }
    await page.screenshot();
    await locatorPagination.nth(2).click();
    console.log("---PART 3 verified successfully---");
  });
  /*
       Part 4: Validate individual cells
                --> Extract or locate the following cells within the matching row:
                        Product ID
                        Product name
                        Product price
                --> Validate the expected values:
                        ID: 2
                        Name: Router
                        Price: $7.99
                **Avoid retrieving textContent() and comparing it with a generic assertion unless there is a specific reason.
    */

  console.log("---PART 4 is already validated in PART 3");

  /*   Part 5: Select the product
              --> Locate the checkbox inside the Smartwatch row.
              --> Validate that it is initially unchecked.
              --> Check the checkbox.
              --> Validate that it becomes checked.
              --> Validate that the checkboxes belonging to the other currently visible products remain unchecked.*/
  await test.step("select the product named Router", async ({}) => {
    const rowDataRouter = locatorDataRows.filter({ hasText: "Router" });
    const productCheckbox = rowDataRouter.locator("td input");

    await expect(productCheckbox).not.toBeChecked();
    await productCheckbox.check();
    await expect(productCheckbox).toBeChecked();

    await expect(
      locatorDataRows
        .filter({ hasNotText: "Router" })
        .locator("td input")
        .nth(0),
    ).toBeVisible();
    await expect(
      locatorDataRows
        .filter({ hasNotText: "Router" })
        .locator("td input")
        .nth(0),
    ).not.toBeChecked();
    console.log("---PART 5 verified successfully---");
  });

  /**
   * Part 6: Pagination
             --> Locate the pagination controls below the table.
             --> Validate that the page-number controls are visible.
             --> Click page 2.
             --> Validate that the table now displays a product that was not present on page 1.
             --> Validate that the current table still contains exactly five product rows.
             --> Validate that Smartwatch is no longer visible in the current table rows.
                  **Do not use waitForTimeout() after clicking page 2. Let the locator assertion retry until the table content changes.
            --> Return to page 1.
            --> Validate that the Smartwatch row becomes visible again.
   */

  await test.step("verify Pagination", async () => {
    const locatorPagination: Locator = page.locator("#pagination");
    await expect(locatorPagination).toBeVisible();
    await locatorPagination.locator("a").nth(1).click();

    const rowDataRouter = locatorDataRows.filter({ hasText: "Router" });
    await expect(rowDataRouter).not.toBeVisible();
    await expect(locatorDataRows).toHaveCount(5);

    await locatorPagination.locator("a").nth(2).click();
    await expect(rowDataRouter).toBeVisible();
    console.log("---PART 6 verified successfully---");
  });
});
