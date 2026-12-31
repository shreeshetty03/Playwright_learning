//Copied all code from ClientApp.spec.js
//We are trying to integrate API with Web automation
//using request we integrate API here
const {test, expect, request} = require('@playwright/test');
//It is stored as javascript object, json means  {"userEmail":"anshikaw@gmail.com","userPassword":"Learning@830$3mK3"}
// At RunTime this wil be converted to json
const loginPayLoad = {userEmail:"anshikaw@gmail.com",userPassword:"Learning@830$3mK3"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;
//Fixtures & Pageobject

//Extract the token which is used for login, using this we can skip usual login.
test.beforeAll( async()=>
{
    //Login API
    const apiContext = await request.newContext();
    // First parameter is the request url and the second we can pass body, header
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:loginPayLoad
    })//200,201,
    //Assertion to check the status code. Here 200,201 is passed status code
    expect(loginResponse.ok()).toBeTruthy();
    //make into json
    const loginResponseJson = await loginResponse.json();
    //Extract the token
    token = loginResponseJson.token;
    console.log(token);

    //Create Order API
    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data : orderPayLoad,
        headers:{
                    'Authorization' :token,
                    'Content-Type'  : 'application/json'
                },
    })
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];
});


//create order is success
test('@API Place the order', async ({page})=>
{    //Injecting javascript here, playwright directly access our browsers local storage to insert token.
    // It has 2 argument, first where are we injecting, second is exact value
    page.addInitScript(value => {
       //we are adding a token in a local storage of our browser
       //setItem function also accepts 2 argument('key',value)
        window.localStorage.setItem('token',value);
    }, token );
    //Navigates to landing page 
    await page.goto("https://rahulshettyacademy.com/client");
    //Click on my orders button
    await page.locator("button[routerlink*='myorders']").click();
    //Wait for the orders to load
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    //Checking is the created order is displaying in order history page
    for(let i =0; i<await rows.count(); ++i)
    {
        const rowOrderId =await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails =await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});

//Verify if order created is showing in history page
// Precondition - create order
