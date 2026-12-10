import { test, expect } from '@playwright/test';

test("validate url", async ({ page }) => { 
    
    await page.goto("https://www.automationexercise.com/");
    
   let url : string =await page.url();
    console.log("url: ", url)

//    console.log("title: ", page.url())  --This will be skipped becuase of await statement was not given.
//    console.log("title: ", await page.url())  --This will work fine.

    await expect(page).toHaveURL(/www.automationexercise.com/)
});