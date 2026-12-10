import { test, expect, Locator } from '@playwright/test';

test("Verify xpath axes", async ({ page }) => {

    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    //1.self: taken Germany as self
    const ele1: Locator = page.locator("//td[text()='Germany']/self::td");  //We don't need to write self axes. it can be identifies by itself.
    await expect(ele1).toBeVisible();
    await expect(ele1).toHaveText("Germany");

    console.log("1.Self: ", await ele1.textContent());


    //2.parent: taken Francisco Chang as self
    const ele2: Locator = page.locator("//td[text()='Francisco Chang']/parent::tr");
    await expect(ele2).toBeVisible();
    await expect(ele2).toContainText("Francisco Chang");

    console.log("2.parent: ", await ele2.textContent());

    //3.child: taken tbody as self
    const ele3: Locator = page.locator("//*[@id='customers']//tr[1]/child::th");

    let headers: String[] = await ele3.allTextContents();

    console.log("3.child");
    for (let header of headers) {
        console.log("   ele: ", header)
    }

    //4.ancestor: taken Francisco Chang as self
    const ele4: Locator = page.locator("//*[text()='Francisco Chang']/ancestor::div/h3");
    await expect(ele4).toBeVisible();
    await expect(ele4).toHaveText("Example");

    console.log("4.ancestor: ", await ele4.textContent());

    //5.descendant: get all <td> elements under the table
    const ele5: Locator = page.locator("//table[@id='customers']/descendant::td");
    let descendants: string[] = await ele5.allTextContents();

    console.log("5.descendent:");
    for (let descendant of descendants) {
        console.log("   ele: ", descendant)
    }

    //6.following: get the <td> that comes after 'Germany'
    const ele6: Locator = page.locator("(//*[text()='Germany']/following::td)[1]");
    await expect(ele6).toBeVisible();
    await expect(ele6).toHaveCount(1);

    await expect(ele6).toContainText("Moctezuma");

    console.log("6.following: ", await ele6.textContent());

    //7.following-sibling: get the <td>, for right of 'Germany'
    const fsloc: Locator = page.locator("//td[text()='Germany']/following-sibling::td");
    await expect(fsloc).toHaveCount(0);

    //following-sibling: get the <td>, for right of 'Maria Anders'
    const ele7: Locator = page.locator("//td[text()='Maria Anders']/following-sibling::td");
    await expect(ele7).toHaveCount(1);

    console.log("7.following-sibling for Maria Anders: ", await ele7.textContent());
    
    //8.preceding: get the preceding just before 'Germany'
    const ele8: Locator = page.locator("//td[text()='Germany']/preceding::td[1]");
    await expect(ele8).toHaveCount(1);

    console.log("8.preceding for Germany: ", await ele8.textContent());

    //9.preceding-sibling: get the preceding-sibling before 'Germany'
    const ele9: Locator = page.locator("//td[text()='Germany']/preceding-sibling::td");
    await expect(ele9).toHaveCount(2);

    console.log("9.preceding-sibling for Germany: ");

    let eles:string[]=await ele9.allTextContents();
    for (let ele of eles) { 
        console.log("  ele:", ele);
    }
});
