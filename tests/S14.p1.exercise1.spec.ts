import { test, expect, Page, Locator } from '@playwright/test';


/* GOAL:
Open the practice website.
Validate that the page URL contains testautomationpractice.
Validate that the page title contains Automation Testing Practice.
Validate that the Name input field is visible and editable.
Enter your name in the Name field.
Validate that the Name field contains the entered value.
Enter an email address.
Validate that the Email field contains the entered email.
Select the Male radio button.
Validate that the Male radio button is selected.
Validate that the Female radio button is not selected.
Select the Sunday and Saturday checkboxes.
Validate that both selected checkboxes are checked.
Validate that one unselected weekday checkbox is not checked.
Select Canada from the Country dropdown.
Validate that the Country dropdown contains the expected selected value.
Validate that the Submit button is visible and enabled.
Validate that the page contains exactly seven weekday checkboxes.
Add a custom assertion message to at least one important validation.
Do not use fixed waiting.
*/




async function launchURL(page: Page) {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await expect(page).toHaveURL(/testautomationpractice/);
    await expect(page).toHaveTitle(/Automation Testing Practice/);
}

test('Verify Build a Complete Login Test', async ({ page }) => {

    await test.step('Open and validate the practice page', async () => {
        await launchURL(page);
    });

    const labelName: Locator = page.locator(".form-group label[for='textbox']").filter({ hasText: 'Name:' });
    await expect(labelName).toBeVisible();

    const inputName: Locator = page.getByPlaceholder("Enter Name");
    await expect(inputName).toBeVisible();
    await expect(inputName).toBeEditable();

    const name: string = "Jemish";
    await inputName.fill(name);

    expect(inputName).toHaveValue(name);

    const labelEmail: Locator = page.locator(".form-group label[for='textbox']").filter({ hasText: 'Email:' });
    await expect(labelEmail).toBeVisible();

    const inputEmail: Locator = page.getByPlaceholder("Enter EMail");
    await expect(inputEmail).toBeVisible();
    await expect(inputEmail).toBeEditable();

    const email: string = "Jemish20@gamil.com";
    await inputEmail.fill(email);

    expect(inputEmail).toHaveValue(email);

    const radioM: Locator = page.locator("#male");
    const radioF: Locator = page.locator("#female");


    await radioM.check();
    await expect(radioM).toBeChecked();
    await expect(radioF).not.toBeChecked();

    const valueCheckboxes: string[] = ["Sunday", "Saturday"];

    const locatorCheckboxes: Locator[] = valueCheckboxes.map(day => page.getByLabel(day));

    for (let locator of locatorCheckboxes) {
        await locator.check();
        await expect(locator).toBeChecked();
    }

    await expect(page.getByLabel('Monday')).not.toBeChecked();

    const selectCountry: Locator = page.locator("#country");
    await selectCountry.selectOption({ label: 'Canada' });
    await expect(selectCountry).toHaveValue('canada');

    const buttonSubmit: Locator = page.locator("button.submit-btn");
    await expect(buttonSubmit, "Submit button is not visible").toBeVisible();
    await expect(buttonSubmit).toBeEnabled();

    expect(page.locator('input.form-check-input[type="checkbox"]'), 'Length of days is not matching').toHaveCount(7);

});