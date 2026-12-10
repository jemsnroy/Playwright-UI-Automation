import { BrowserContext, test, expect, Locator, Page } from '@playwright/test';

test('verify multiple windows or tabs test using page event', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForURL('/testautomationpractice.blogspot.com/');

    const locatorNewTab: Locator = page.getByRole('button', { name: 'New Tab' });


    // The given both waiting for page event and clicking on the parent page element should be done simultaneously.
    // const newPage: Page = await parentContext.waitForEvent('page');
    // await locatorNewTab.click();

    const parentContext: BrowserContext = page.context();
    const [childTab] = await Promise.all([parentContext.waitForEvent('page'), locatorNewTab.click()]); //page event will be used less commonly.

    //To Switch between windows or tabs we can use page references. There is no suce explicite method in PW.
    const parentURL: string = page.url(); // Will return the URL for parent tab.
    const childURL: string = childTab.url(); // will return the URL for child childTab. Similarly we can perform all the action using page refrences.

    console.log("parentURL:", parentURL);
    console.log("childURL:", childURL);
});

test('verify multiple windows or tabs test using popup event', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForURL('**\/testautomationpractice.blogspot.com/');

    const locatorNewTab: Locator = page.getByRole('button', { name: 'New Tab' });

    // The given both waiting for page event and clicking on the parent page element should be done simultaneously.
    // const newPage: Page = await page.waitForEvent('popup');
    // await locatorNewTab.click();

    const parentContext: BrowserContext = page.context();
    const [childTab] = await Promise.all([page.waitForEvent('popup'), locatorNewTab.click()]); //page event will be used less commonly.

    //To Switch between windows or tabs we can use page references. There is no suce explicite method in PW.
    const parentURL: string = page.url(); // Will return the URL for parent tab.
    const childURL: string = childTab.url(); // will return the URL for child childTab. Similarly we can perform all the action using page refrences.

    console.log("parentURL:", parentURL);
    console.log("childURL:", childURL);

    const pageCount: Number = parentContext.pages().length;
    console.log('number of open tab or window:', pageCount);

    // We can access it using indexes and page object references as well.
    const parentTitle: string = await parentContext.pages()[0].title();
    const childTitle: string = await parentContext.pages()[1].title();

    console.log("parentTitle:", parentTitle);
    console.log("childTitle:", childTitle);
});