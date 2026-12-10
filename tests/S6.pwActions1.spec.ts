import { test, expect, Locator } from '@playwright/test';

test("1. input text", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const nameele: Locator = page.getByRole("textbox", { name: 'name' })
    await expect(nameele).toBeVisible();

    const placeHolderText1: string | null = await nameele.getAttribute("placeholder");
    expect(placeHolderText1).toContain("Enter Name"); //.toContain("") method

    console.log("placeHolderText1: ", placeHolderText1)

    const maxlengthF1: string | null = await nameele.getAttribute("maxlength");
    expect(await nameele.getAttribute("maxlength")).toBe("15"); //.toBe("") method
    console.log("maxlengthF1: ", maxlengthF1)

    //.fill() - input text
    await nameele.fill("TestUser");
    console.log("name: ", await nameele.textContent());  //This will not return the entered value beacuse even on HTMl page after enetering if inspect that will not be there. This will retruns empty.

    const actVal: string = await nameele.inputValue(); //.inputValue() method
    expect(actVal).toBe("TestUser");
    console.log("name: ", actVal);

    const emailele: Locator = page.getByPlaceholder("Enter EMail");
    await expect(emailele).toBeEditable();  //.toBeEditable() method
    await emailele.fill("testuser01@gmail.com");
    console.log("email: ", await emailele.inputValue());

    const phoneele: Locator = page.getByRole("textbox", { name: "phone" });
    await expect(emailele).toBeEditable();
    await phoneele.fill("9876543210");
    console.log("phone: ", await phoneele.inputValue());

    const addressele: Locator = page.getByLabel("Address:");
    await expect(addressele).toBeEditable();
    await addressele.fill("A1/100,TestUser St. NB, India");
    console.log("address: ", await addressele.inputValue());
})

test.only("2. Radio Button test", async ({ page }) => {  //.only annotation is used to specified which test we want to run.

    await page.goto("https://testautomationpractice.blogspot.com/");

    const labelMale: Locator = page.getByLabel("Male", { exact: true });

    await expect(labelMale).toBeVisible();
    await expect(labelMale).toBeEnabled();
    expect(await labelMale.isChecked()).toBe(false);

    await labelMale.check();
    expect(await labelMale.isChecked()).toBe(true);
})


test("3. Checkboxes Test", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    /*
        // i. select a single checkbox:
        const labelSunday: Locator = page.getByLabel("Sunday", { exact: true });
        await expect(labelSunday).toBeVisible();
        await expect(labelSunday).toBeEnabled();
    
        expect(await labelSunday.isChecked()).toBe(false);
        await labelSunday.check();
        expect(await labelSunday.isChecked()).toBe(true);
        console.log("Checkbox is checked: ", await labelSunday.isChecked());
    
        */

    // ii. select all the checkboxes: strategy 1:

    const labelsDays: string[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const lenghtOfArray: Number = labelsDays.length;
    expect(lenghtOfArray).toBe(7);

    for (const labelDay of labelsDays) {
        console.log("label: ", labelDay);
        const locator: Locator = page.getByLabel(labelDay, { exact: true });

        expect(await locator.isChecked()).toBe(false);
        await locator.check();
        expect(await locator.isChecked()).toBe(true);
    }


    /*
     // ii. select all the checkboxes: strategy 2:
 
     const locators: Locator[] = labelsDays.map(label => page.getByLabel(label, { exact: true }));
 
     for (const locator of locators) {
         expect(await locator.isChecked()).toBe(false);
         await locator.check();
         expect(await locator.isChecked()).toBe(true);
     }*/

    // iii. uncheck last three checkboxes: 
    const locators: Locator[] = labelsDays.map(label => page.getByLabel(label, { exact: true }));

    for (const locator of locators.slice(-3)) {
        expect(await locator.isChecked()).toBe(true);
        await locator.uncheck();
        expect(locator).not.toBeChecked();
        expect(await locator.isChecked()).toBe(false);
    }

    await page.waitForTimeout(5000);

    // iv: Toggle checkboxes: if checked unchecked it and vice versa.
    for (const locator of locators) {
        if (await locator.isChecked() === true) {
            await locator.uncheck();
            await expect(locator).not.toBeChecked();
        }
        else {
            await locator.check();
            await expect(locator).toBeChecked();
        }
    }

    // v: Select random checkboxes by index (1,3,6):
    const indexes: number[] = [1, 3, 6];


    for (const i of indexes) {

        const label: string = labelsDays[i];
        const loc: Locator = page.getByLabel(label, { exact: true });
        await loc.check();
        expect(await loc.isChecked()).toBe(true);
    }
})