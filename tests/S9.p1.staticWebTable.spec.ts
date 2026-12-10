import { test, expect, Locator } from '@playwright/test';

test("Verify static table", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const tableBook: Locator = page.locator("table[name='BookTable']");

    // 1. Count the number of rows and columns:

    // const rows: Locator = page.locator("table[name='BookTable'] tr");
    const rows: Locator = tableBook.locator("tr");
    await expect(rows).toHaveCount(7);
    const rowCount: number = await rows.count();
    console.log("ROW count: ", rowCount);

    const colummns: Locator = tableBook.locator("th");
    const columnCount: number = await colummns.count();
    expect(columnCount).toBe(4);
    console.log("COLUMN count: ", columnCount);

    // 2. Read all the data from 2nd row:
    const row2Locator: Locator = rows.nth(2);
    const expRowText: string[] = await row2Locator.allInnerTexts();
    console.log("Content of 2nd ROW: ", expRowText.join("\t"));

    const row2Cells: Locator[] = await row2Locator.locator("td").all();
    console.log("ROW2 cell value:");
    for (let cell of row2Cells) {
        console.log(await cell.innerText());
    }

    // 3. Read all the data from the table excluding header:
    const rowArray: Locator[] = await rows.all();

    console.log("Entire table content:");
    for (let row of rowArray.slice(1)) {
        const text: string[] = await row.locator("td").allInnerTexts();
        console.log(text.join("\t"));
    }

    //4. Print book name where author is Mukesh:

    let books: string[] = [];
    for (let rowLocator of rowArray.slice(1)) {
        const authorName: string = await rowLocator.locator("td").nth(1).innerText();
        const bookName: string = await rowLocator.locator("td").nth(0).innerText();
        if (authorName === 'Mukesh') {
            books.push(bookName);
        }
    }
    console.log("Mukesh is the author of: ", books);

    //5. Calculate the price of all books:
    let totalPrice: number = 0;
    for (let row of rowArray.slice(1)) {
        const price: string = await row.locator("td").nth(3).innerText();
        totalPrice = totalPrice + parseInt(price);
    }
    console.log("Total price of the book will be: ", totalPrice);
});