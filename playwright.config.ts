/// <reference types="node" />
import { defineConfig, devices } from "@playwright/test";
import path from 'path';
import { cleanupOldReports } from './utils/reporter/reportCleanup.util';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });


// Generate one execution timestamp per Playwright run
if (!process.env.PLAYWRIGHT_EXECUTION_TIMESTAMP) {
  const executionDate = new Date();

  const date = [
    executionDate.getFullYear(),
    String(executionDate.getMonth() + 1).padStart(2, '0'),
    String(executionDate.getDate()).padStart(2, '0')
  ].join('-');

  const time = [
    String(executionDate.getHours()).padStart(2, '0'),
    String(executionDate.getMinutes()).padStart(2, '0'),
    String(executionDate.getSeconds()).padStart(2, '0'),
    String(executionDate.getMilliseconds()).padStart(3, '0')
  ].join('-');

  process.env.PLAYWRIGHT_EXECUTION_TIMESTAMP =
    path.join(date, time);
}

// Generate dynamic report directory
const reportPath = path.join(
  process.cwd(),
  'execution-reports',
  process.env.PLAYWRIGHT_EXECUTION_TIMESTAMP
);

// Root directory for historical reports
const reportsDirectory = path.join(
  process.cwd(),
  'execution-reports'
);

// Automatically delete reports older than 7 days
cleanupOldReports(reportsDirectory, {
  retentionDays: 7,
  currentReportPath: reportPath,
  dryRun: false //Important: With dryRun: true, no folders should be deleted.
});
/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 2,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    // 1. Console reporter
    ['list', {
      printSteps: false
    }],

    // 2. Playwright HTML reporter
    [
      'html',
      {
        open: 'never', //open, always, never, or on-failure
        outputFolder: path.join(reportPath, 'playwright-report'),
        title: 'Enterprise Automation Test Report'
      }
    ],
    // 3. Allure results reporter
    [
      'allure-playwright',
      {
        resultsDir: path.join(reportPath, 'allure-results')
      }
    ],
    // 4. Automatic Allure HTML generator
    [
      './utils/reporter/allureHtmlReporter.util.ts',
      {
        reportPath
      }
    ]
  ],
  outputDir: path.join(reportPath, 'test-results'),

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on",
    screenshot: { mode: "on", fullPage: true },
    video: "off",
    testIdAttribute: "data-testid, id",
    //actionTimeout: 0,
    //navigationTimeout: 0,
    /*expect: {
      timeout: 0,
    }*/
  },

  /* Configure projects for major browsers */
  projects: [
    /* {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },*/

    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },

    /*{
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
