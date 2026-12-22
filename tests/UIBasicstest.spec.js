const{test, expect}=require('@playwright/test');


/*test('First playwright test', aync function(){

});*/

test(' Browser Context playwright test', async({browser})=>{
      const context = await browser.newContext();
      const page =  await context.newPage();
      // instead of repeating await page.locator('#username').fill("rahulshetty"); passed into a variable
       const userName = page.locator('#username');
      const signIn = page.locator("#signInBtn");
        const cardTitles =  page.locator(".card-body a");

      await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
       //passed the wrong usernamehere to grab the error 'Incorrect username/password.'
      await userName.fill("rahulshetty");
     
      await page.locator("[type='password']").fill("Learning@830$3mK2");
      await signIn.click();

      //locator to where we get an error
      console.log(await page.locator("[style*='block']").textContent());
       // assertion to check is it getting the expected error. Here passed the substring that is incorrect from the sentence
      await expect(page.locator("[style*='block']")).toContainText('Incorrect');
      //await expect(page.locator("[style*='block']")).toContainText('Incorrect453'); got error  Error: expect(locator).toContainText(expected) failed, checked for 5000ms and then throwed the error element not found
      //[style*='block']; * is regular expression. checks for substring block value for the attribute style

      await userName.fill("");
      await userName.fill("rahulshettyacademy");
      await signIn.click();

      //const cardTitles =  page.locator(".card-body a"); this locator matches 4 element , we just want whether it displays iphone or not

       await expect(await cardTitles.first()).toContainText('iphone X');
       //nth(0) displays first element
      console.log(await cardTitles.nth(1).textContent());
      const allTitles = await cardTitles.allTextContents();
   
      console.log(allTitles);

});

test('Page playwright test', async({page})=>{
      await page.goto("https://google.com");
      console.log(await page.title());
      await expect(page).toHaveTitle("Google")
});

