import { test, expect } from '@playwright/test';
import {
    description,
    epic,
    feature,
    severity,
    story,
    tag
} from 'allure-js-commons';


test("validate title", async ({ page }) => {


    // Allure business hierarchy
    await epic('Web Application');
    await feature('Page Navigation');
    await story('Validate Home Page Title');

    // Test importance
    await severity('normal');

    // Execution classifications
    await tag('Smoke');
    await tag('Regression');

    // Test description
    await description(
        'Verify that the application home page displays the expected title.'
    );


    await page.goto("https://www.automationexercise.com/");

    let title: string = await page.title();

    console.log("title: ", title)
    await expect(page).toHaveTitle("Automation Exercise")
});