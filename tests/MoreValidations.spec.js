  const {test,expect} = require('@playwright/test')

//test.describe.configure({mode:'parallel'});
//test.describe.configure({mode:'serial'});

test("@Web Popup validations",async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    // await page.goto("http://google.com");
    // await page.goBack();
    // await page.goForward();

    //By default a box is visible
    await expect(page.locator("#displayed-text")).toBeVisible();
    //Afer clicking hide button, box is hidden
    await page.locator("#hide-textbox").click();
    //Assertion to check is the box is hidden or not
    await expect(page.locator("#displayed-text")).toBeHidden();
   // await page.pause();
   // Alert--> In playwright they call as dialog, here it accepts the pop up
    page.on('dialog',dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    //Hover hover the button
    await page.locator("#mousehover").hover();
    //Validation for frames
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    //Extracting a number
     const textCheck =await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);


})
