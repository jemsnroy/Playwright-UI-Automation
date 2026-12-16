import { test, expect, Locator } from '@playwright/test';

test("Verify dropdown is sorted", async ({ page }) => {

    // STEP1: Get the common locator for all the options.
    // STEP2: Get the value of all the option in form of an Array.
    // STEP3: Apply sort method and store it in new Array.
    // STEP4: Compare the original and sorted Array.
    // (If both matched that means the original array/ Dropdown options are sorted)

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.waitForTimeout(1000);

    const colorOptions: Locator = page.locator("css=#colors>option");

    const myArray: string[] = (await colorOptions.allTextContents()).map(text => text.trim());
    console.log("Original Array: ", myArray);

    // const sortedArray1: string[] = myArray.sort();
    // console.log("Sorted Array1: ", sortedArray1);

    // expect(myArray).toEqual(sortedArray1);   // This assertion should be failed. 
    // Becuase .sort() will not just apply to the newArray, 
    // but it will change the original array as well.

    // If we want to use .sort() without impacting the original array,
    // we should use spread syntax (...). It takes every element from original and places it into a new array.

    const sortedArray2: string[] = [...myArray].sort();
    console.log("Sorted Array2: ", sortedArray2);

    expect(myArray).toEqual(sortedArray2);   // toEqual() - Use to comapare the contents

    if (myArray === sortedArray2) {
        console.log("Original array is sorted.")
    } else {
        console.log("Original array is not sorted.")
    }
})