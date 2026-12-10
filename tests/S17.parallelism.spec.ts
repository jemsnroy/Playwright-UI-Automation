import { test, expect } from "@playwright/test";

//By default tests in different file will execute in parallel but in the same file it will run in serial.

// So to enable parallel mode for single file
test.describe.configure({ mode: 'parallel' });
//or from playwright.config.ts
// fullyParallel:true
//or npx playwright test tests/S17.parallelism.spec.ts --workers=4

//If you want to disabled parallelism :
// test.describe.configure({ mode: "serial" });
// or --workers=1


test("test 1", async ({}) => {
  console.log("print test 1");
});

test("test 2", async ({}) => {
  console.log("print test 2");
});

test("test 3", async ({}) => {
  console.log("print test 3");
});

test("test 4", async ({}) => {
  console.log("print test 4");
});
