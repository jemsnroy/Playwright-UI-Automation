import { expect, test, Locator } from "@playwright/test";

test("verify video feature from inside the test", async ({ browser }) => {
  const context = await browser.newContext({
    recordVideo: {
      dir: "./videos",
    },
  });

  const page = await context.newPage();
  await page.goto("https://testautomationpractice.blogspot.com/");

  const nameele: Locator = page.getByRole("textbox", { name: "name" });
  await expect(nameele).toBeVisible();

  const placeHolderText1: string | null =
    await nameele.getAttribute("placeholder");
  expect(placeHolderText1).toContain("Enter Name"); //.toContain("") method

  console.log("placeHolderText1: ", placeHolderText1);

  const maxlengthF1: string | null = await nameele.getAttribute("maxlength");
  expect(await nameele.getAttribute("maxlength")).toBe("15"); //.toBe("") method
  console.log("maxlengthF1: ", maxlengthF1);

  //.fill() - input text
  await nameele.fill("TestUser");
  console.log("name: ", await nameele.textContent()); //This will not return the entered value beacuse even on HTMl page after enetering if inspect that will not be there. This will retruns empty.

  const actVal: string = await nameele.inputValue(); //.inputValue() method
  expect(actVal).toBe("TestUser");
  console.log("name: ", actVal);

  const emailele: Locator = page.getByPlaceholder("Enter EMail");
  await expect(emailele).toBeEditable(); //.toBeEditable() method
  await emailele.fill("testuser01@gmail.com");
  console.log("email: ", await emailele.inputValue());

  const phoneele: Locator = page.getByRole("textbox", { name: "phone" });
  await expect(emailele).toBeEditable();
  await phoneele.fill("9876543210");
  console.log("phone: ", await phoneele.inputValue());

  const addressele: Locator = page.getByLabel("Address:");
  await expect(addressele).toBeEditable();
  await addressele.fill("A1/100,TestUser St. NB, India");
  console.log("address: ", await addressele.inputValue());

  await context.close();
});
