import { test, expect, Page } from "@playwright/test";
import dataList from "../../testdata/dataList.json";

//Reading the data from dataList.json for data-driven testing:

test.describe("Login Tests", () => {

    // WAY1: Using for...of loop for parameterization
    for (const { objectname, email, password, status } of dataList) {
        test(`login with ${objectname} - ${email} and ${status}`, async ({ page }) => {
            await loginToDemoApp(email, password, status, page);
        })
    }

    // WAY2: Using forEach loop for parameterization

    /* dataList.forEach(({ objectname, email, password, status }) => {
         test(`login with ${email} and ${status}`, async ({ page }) => {
             await loginToDemoApp(email, password, status, page);
         });
     });*/
});

/*Reading a specific file for specific object*/
import {getTestDataFromJSON} from '../../utils/readers/readerJSON.util'

const testData = getTestDataFromJSON("dataList.json",'DataSet1')

test.only(`login with ${testData.objectname} - ${testData.email} and ${testData.status}`, async ({ page }) => {
    await loginToDemoApp(testData.email, testData.password, testData.status, page);
})

async function loginToDemoApp(email: string, password: string, status: string, page: Page) {

    await page.goto("https://demowebshop.tricentis.com/login");
    await page.waitForLoadState("domcontentloaded");

    await page.getByRole("link", { name: "Log in" }).click();
    await page.getByRole("textbox", { name: "Email:" }).fill(email);
    await page.getByRole("textbox", { name: "Password:" }).fill(password);
    await page.getByRole("button", { name: "Log in" }).click();

    if (status === "valid") {
        await expect(page.getByRole("link", { name: "Log out" }), "Expected Log out link to be visible for valid login").toBeVisible();
    } else {
        await expect(page.getByRole("link", { name: "Log in" }), "Expected Log in link to be visible for invalid login").toBeVisible();
    }
}