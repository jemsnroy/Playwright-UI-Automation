import { test, expect } from '@playwright/test';

test("validate title", async ({ page }) => { 
    
    await page.goto("https://www.automationexercise.com/");
    
   let title : string = await page.title();

    console.log("title: ",title)
    await expect(page).toHaveTitle("Automation Exercise")
});