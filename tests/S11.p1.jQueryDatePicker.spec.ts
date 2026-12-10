import { test, expect, Locator, Page } from "@playwright/test";

async function launchURL(page: Page) {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.waitForTimeout(2000);
}

// WAY1: If input tag is there then we can directly pass the expected date using .fill() method.
test("verify jQuery date picker", async ({ page }) => {
  await launchURL(page);

  const datePicker1: Locator = page.locator("#datepicker");
  await expect(datePicker1).toBeVisible();
  await datePicker1.fill("10/26/2026");
  await page.screenshot();
});

//WAY2: We can select the date (Past or Future) for different date picker by implementing the logic.

// STEP1: First verify month and year is matching with expected one.
// STEP2: Then retrieve the date locator and select the expected one.
// STEP3: Then verify the actual input value is matching with the expected selection or not.

test("verify date selection logic", async ({ page }) => {
  await launchURL(page);

  const year = "2027";
  const month = "February";
  const day = "20";

  const datePicker1: Locator = page.locator("#datepicker");
  await datePicker1.click();

  const nextLocator: Locator = page.getByTitle("Next");

  while (true) {
    const actualMonth: string = await page
      .locator(".ui-datepicker-month")
      .innerText();

    const actualYear: string = await page
      .locator(".ui-datepicker-year")
      .innerText();

    if (actualMonth === month && actualYear === year) {
      break;
    }
    await nextLocator.click();
  }

  const dates: Locator[] = await page
    .locator(".ui-datepicker-calendar a")
    .all();
  for (let date of dates) {
    const dateText: string = await date.innerText();
    if (dateText === day) {
      await date.click();
      break;
    }
  }
  await expect(datePicker1).toHaveValue("02/20/2027");
});

// For this test we have try to create a common method which we can call and select any date we want so that we don't need to draft a seperate code for future and past dates.

test("Verify date selection for past and future", async ({ page }) => {
  await launchURL(page);
  const datePicker1: Locator = page.locator("#datepicker");
  await datePicker1.click();

  const year = "2024";
  const month = "February";
  const day = "20";

  await selectDate(year, month, day, page, false);
  await expect(datePicker1).toHaveValue("02/20/2024");
});

async function selectDate(
  year: string,
  month: string,
  day: string,
  page: Page,
  isFuture: boolean,
) {
  const buttonLocator: Locator = isFuture
    ? page.getByTitle("Next")
    : page.getByTitle("Prev");

  while (true) {
    const actualMonth: string = await page
      .locator(".ui-datepicker-month")
      .innerText();

    const actualYear: string = await page
      .locator(".ui-datepicker-year")
      .innerText();

    if (actualMonth === month && actualYear === year) {
      break;
    }
    await buttonLocator.click();
  }
  const dates: Locator[] = await page
    .locator(".ui-datepicker-calendar a")
    .all();
  for (let date of dates) {
    const dateText: string = await date.innerText();
    if (dateText === day) {
      await date.click();
      break;
    }
  }
}
