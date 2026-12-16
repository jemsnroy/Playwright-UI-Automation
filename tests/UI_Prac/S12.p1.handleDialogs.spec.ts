import { test, expect, Locator } from '@playwright/test';

test('verify dafault dialog handler', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("#alertBtn").click(); //Here we didn't register any dialog handler so alert will be handled by playwright. As of it is a default function.
    await page.waitForTimeout(2000);
});

test('verify alert dialog', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', async(dialog) => {
        const dialogType: string = dialog.type();
        console.log("dialogType", dialogType);
        expect(dialogType).toContain('alert');

        const dialogmessage:string=dialog.message();
        console.log("dialogmessage", dialogmessage);
        expect(dialogmessage).toContain('I am an alert box!');
        await dialog.accept();
    })

    await page.locator("#alertBtn").click();
    await page.waitForTimeout(2000);
});

test('verify confirm dialog', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', (dialog) => {
        const dialogType: string = dialog.type();
        console.log("dialogType", dialogType);
        expect(dialog.type()).toContain('confirm');

        const dialogmessage: string = dialog.message();
        console.log("dialogmessage", dialogmessage);
        expect(dialog.message()).toContain('Press a button!');
        dialog.dismiss();
    })

    await page.locator("#confirmBtn").click();
    await page.waitForTimeout(2000);
});

test('verify prompt dialog', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', (dialog) => {
        const dialogType: string = dialog.type();  //.type();
        console.log("dialogType", dialogType);
        expect(dialogType).toContain('prompt');

        const dialogmessage: string = dialog.message(); //.message();
        console.log("dialogmessage", dialogmessage);
        expect(dialog.message()).toContain('Please enter your name:');

        const dialogDefaultValue: string = dialog.defaultValue(); //.defaultValue();
        console.log("dialogDefaultValue", dialogDefaultValue);
        expect(dialogDefaultValue).toContain('Harry Potter');

        dialog.dismiss(); //.accept(); && .dismiss();
    })

    await page.locator("#promptBtn").click();
    await page.waitForTimeout(2000);
});