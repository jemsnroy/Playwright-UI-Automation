import { test, expect, Locator, Page } from "@playwright/test";

// For this class, we are selecting a range for date.
// check in = June 20, 2027
// check out = September 21, 2027

test("verify date range selection", async ({ page }) => {
  await page.goto("https://www.booking.com/");

  await page.waitForTimeout(5000);

  const rangeInput: Locator = page.locator(
    "button[data-testid='searchbox-dates-container']",
  );
  await rangeInput.click();

  const checkInYear = "2027";
  const checkInMonth = "June";
  const checkInDay = "20";

  await selectDate(checkInYear, checkInMonth, checkInDay, true, page);

  const checkOutYear = "2027";
  const checkOutMonth = "September";
  const checkOutDay = "21";
  await selectDate(checkOutYear, checkOutMonth, checkOutDay, true, page);
});

async function selectDate(
  year: string,
  month: string,
  day: string,
  isCheckIn: boolean,
  page: Page,
) {
  const expMonthAndYear: string = month + " " + year;
  console.log("expMonthAndYear", expMonthAndYear);

  while (true) {
    const textLocator: string = isCheckIn
      ? await page.locator("h3[id]").nth(0).innerText()
      : await page.locator("h3[id]").nth(1).innerText();

    if (textLocator === expMonthAndYear) {
      break;
    }
    await page.getByLabel("Next month").click();
  }

  const table: Locator = isCheckIn
    ? page.locator("table[class]").nth(0)
    : page.locator("table[class]").nth(1);
  const dates: Locator[] = await table.locator("tbody td").all();

  for (let date of dates) {
    const dateText: string = await date.innerText();
    if (dateText === day) {
      await date.click();
      break;
    }
  }
  const finalText: string = isCheckIn
    ? await page.locator("[data-testid='date-display-field-start']").innerText()
    : await page.locator("[data-testid='date-display-field-end']").innerText();

  const expText: string = isCheckIn ? "Jun 20" : "Jul 21";
  expect(finalText).toContain(expText);
}
