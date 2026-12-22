const{test, expect}=require('@playwright/test');
test.only(' Browser Context playwright test', async({page})=>{
     const email = "anshikaw@yahoo.com";
   //const productName = 'ZARA COAT 3';
   //const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Learning@830$3mK3");
   await page.locator("[value='Login']").click();
  // const titles = await page.locator(".card-body b").allTextContents(); if you give this here--> playwright will not give the list it jus return empty list.
  //allTextContents() method doesn't have the wait mechanism. check official doc if needed
  // await page.waitForLoadState('networkidle');
  // ppl where finding flakiness with above code. below one can be used as alternative. waitFor() works only for 1 element. locator page.locator(".card-body b") returning 4 element, so used first() to get one element here
    await page.locator(".card-body b").first().waitFor();
const titles = await page.locator(".card-body b").allTextContents();
console.log(titles)
})