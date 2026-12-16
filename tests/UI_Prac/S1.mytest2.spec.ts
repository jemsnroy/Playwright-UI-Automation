import { test, expect } from '@playwright/test';
import { setAllureMetadata } from '../../utils/reporter/allureMetadata.util';


test("validate url", async ({ page }) => { 
    
await setAllureMetadata({
    epic: 'Web Application',
    feature: 'Page Navigation',
    story: 'Validate Home Page URL',
    severity: 'normal',
    tags: ['Smoke', 'Regression'],
    owner: 'QA Automation',
    description:
      'Verify that the application home page displays the expected url.'
  });

    await page.goto("https://www.automationexercise.com/");
    
   let url : string =await page.url();
    console.log("url: ", url)

//    console.log("title: ", page.url())  --This will be skipped becuase of await statement was not given.
//    console.log("title: ", await page.url())  --This will work fine.

    await expect(page).toHaveURL(/www.automationexercise.com/)
});