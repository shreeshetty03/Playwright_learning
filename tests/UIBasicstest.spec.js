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


 test.only('@Web UI Controls', async ({page})=>
 {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator('#username');
    const signIn = page.locator("#signInBtn");
    //this the locator of blinking text in website
    const documentLink = page.locator("[href*='documents-request']");
    // select dropdown
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    // radio button
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    //assertion for radio button
    await expect(page.locator(".radiotextsty").last()).toBeChecked();

    //checkbox
    await page.locator("#terms").click();
    await expect( page.locator("#terms")).toBeChecked();
    //you don't have assertion for uncheck
    await page.locator("#terms").uncheck();
    //this is one of different way of assertion for uncheck
    expect( await page.locator("#terms").isChecked()).toBeFalsy();

    // there is some blinking text displaying in website, this is the assertion for it
    await expect(documentLink).toHaveAttribute("class","blinkingText");
 });

  test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");


    // make only 2 steps to run asynchronously
    // if you get 2 windows then you can use as const [newPage1, newPage2]=await Promise.all([]) and use newPage2. respective steps
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   

   const  text = await newPage.locator(".red").textContent(); //Please email us at mentor@rahulshettyacademy.com with below template to receive response
    const arrayText = text.split("@")// ['Please email us at mentor','rahulshettyacademy.com with below template to receive response']

    const domain =  arrayText[1].split(" ")[0]//['rahulshettyacademy.com', 'with', 'below', 'template', 'to', 'receive', 'response']
   //console.log(domain);
   // opening previous page and fill the details you took from new page
    await page.locator("#username").fill(domain);
    //console.log(await page.locator("#username").textContent() 
    //it doesn't print,it is not attached to DOM
    console.log(await page.locator("#username").inputValue());

 })



