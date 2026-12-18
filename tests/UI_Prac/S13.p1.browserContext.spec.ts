import { test, expect, Page, BrowserContext, chromium, firefox, webkit, Browser } from '@playwright/test';

// Browser --> Context --> Page

test("verify page concept", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    console.log("URL: ", page.url());
    console.log("URL: ", await page.title());

});

test("verify browserContext concept", async ({ context }) => {
    const page: Page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
    console.log("URL: ", page.url());
    console.log("URL: ", await page.title());

});

test('verify browser concept', async ({ browser }) => {
    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
    console.log("URL: ", page.url());
    console.log("URL: ", await page.title());
});

// chromium, firefox, webkit - Support

test('verify personlize browser', async () => {                                                                    
    const browser: Browser = await chromium.launch();

    const brContext: BrowserContext = await browser.newContext();
    const page: Page = await brContext.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
    expect(page.url()).toContain("testautomationpractice");
    expect(await page.title()).toContain("Automation Testing");

    console.log("URL: ", page.url());
    console.log("URL: ", await page.title());

    const browser1: Browser = await firefox.launch();
    const brContext1: BrowserContext = await browser1.newContext();
    const page1: Page = await brContext1.newPage();
    await page1.goto("https://testautomationpractice.blogspot.com/");
    expect(page1.url()).toContain("testautomationpractice");
    expect(await page1.title()).toContain("Automation Testing");
    console.log("URL: ", page1.url());
    console.log("URL: ", await page1.title());
});

test('verify personlize browser in parallel mode', async () => {
    // STEP1: LAUNCH BROWSERs
    // STEP2: CREATE CONTEXTs
    // STEP3: CREATE PAGEs
    // STEP4: LAUNCH URLs

    const [browser1, browser2] = await Promise.all([chromium.launch(), firefox.launch()]);
    const [context1, context2] = await Promise.all([browser1.newContext(), browser2.newContext()]);
    const [page1, page2] = await Promise.all([context1.newPage(), context2.newPage()]);
    await Promise.all([page1.goto("https://playwright.dev/"), page2.goto("https://www.selenium.dev/")]);
});