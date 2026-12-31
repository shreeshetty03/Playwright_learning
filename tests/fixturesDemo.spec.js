//This is for custome fixtures, we usually have our default fixtures like browsers,page.
//Using custom fixtures, we are trying to login
const { expect } = require('@playwright/test');
// we are importing customtest
const { customtest } = require('../utils/fixtures.js');
//const { AfterAll } = require('@cucumber/cucumber');


customtest('Fixtures demo', async ({ authenticatedPage,createOrder,testDataForOrder }) => {
   await authenticatedPage.goto('https://rahulshettyacademy.com/client');
   await authenticatedPage.locator("button[routerlink*='myorders']").click();
   await authenticatedPage.locator("tbody").waitFor();
   await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
   console.log(testDataForOrder.productName);


});
