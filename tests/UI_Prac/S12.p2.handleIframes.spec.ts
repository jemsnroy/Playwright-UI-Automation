import { test, expect, Frame, FrameLocator } from '@playwright/test';


test('verify frame object', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/nested_frames");

    const frameArray: Frame[] = page.frames();
    const frameCount: number = frameArray.length;
    console.log("frameCount:", frameCount);


    const topFrame: Frame | null = page.frame({ name: "frame-top" });
    const frameLeft = topFrame?.childFrames()[0];  // .childFrames() returns Frame[] | undefined , to handle undefined we can use coalescing operator (??)
    const childFrames: Frame[] | undefined = topFrame?.childFrames();
    const frameCount1 = childFrames?.length ?? 0; // this basically will set the count to 0 if childFrames return a null or undefined.
    console.log("frameCount:", frameCount1);
    console.log("left frame innerText: ", await frameLeft?.locator("body").innerText());

});

test('verify frameLocator method', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/nested_frames");

    const topFrame: FrameLocator = page.frameLocator("[name='frame-top']");
    const frameLeft: FrameLocator = topFrame.frameLocator("[name='frame-left']");
    console.log("left frame innerText: ", await frameLeft.locator("body").innerText());

});