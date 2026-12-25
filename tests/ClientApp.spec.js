const{test, expect}=require('@playwright/test');
test.only(' Browser Context playwright test', async({page})=>{
     const email = "anshikaw@yahoo.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Learning@830$3mK3");
   await page.locator("[value='Login']").click();
  // const titles = await page.locator(".card-body b").allTextContents(); if you give this here--> playwright will not give the list it jus return empty list.
  //allTextContents() method doesn't have the wait mechanism. check official doc if needed
   await page.waitForLoadState('networkidle');
  // ppl where finding flakiness with above code. below one can be used as alternative. waitFor() works only for 1 element. locator page.locator(".card-body b") returning 4 element, so used first() to get one element here
    await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles)
//Adding product 'ZARA COAT 3cart 
   const count = await products.count();
   for (let i = 0; i < count; ++i) {
      if (await products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   }
    //Go to cart page
    await page.locator("[routerlink*='cart']").click();
   //await page.pause();
   //This is added because after adding product and clicked cart, the list was taking time to load . so this is added.
   // isVisible() method is not in autowaiting(check official doc)
   //wait until li tag is visible on page
   //await page.locator("div li").waitFor();--> throwing error because it was returning multiple elements.so we wait for first one to load
   await page.locator("div li").first().waitFor();
   //"h3:has-text('ZARA COAT 3')" this is not css locator, on top over css locator,playwright has given a feature to find locator.
   // one way is  await products.nth(i).locator("text= Add To Cart").click();
   //below is the other way, it will find a text only fo element which has h3 tag
   // this is majorly to check is it the same product got added in the cart
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
    //await page.locator("[placeholder*='Country']").fill("ind"); --> here it paste ind, auto suggesstion will not display
    // to see auto suggestion we have to enter a letters sequentially.
/*This step may occasionally fail if the application server is slow due to heavy traffic. In such cases, you can introduce a delay and rewrite the step as:
await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
Here, a delay of 150 milliseconds is introduced between each key press.
That means it enters i → (delay 150 ms) → enters n → (delay 150 ms) → enters d*/
   await page.locator("[placeholder*='Country']").pressSequentially("ind");
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
   //.user__name [type='text']  class name:user__name here parent to child traverse
     expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);

   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");


   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
})
