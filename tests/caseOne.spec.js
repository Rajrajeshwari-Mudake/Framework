const { test, expect } = require ('@playwright/test');

test('case one test', async ({page}) => {
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   /*console.log(await page.title());
   await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");*/
   await page.locator("#username").fill("rahulshettyacademy");
   await page.locator("#password").fill("learning");
   //await page.locator("[value='Sign In']").click();
   await page.locator("[class='blinkingText'").click();
   // await page.locator(".card-body h4 a").nth(1).textContent();
  //console.log(await page.locator("[class='alert alert-danger col-md-12']").textContent());


})

test('Child Window', async({browser})=>
{
    const context= await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const link= page.locator("[class='blinkingText']");
    const page2=await Promise.all([
      context.waitForEvent('page'), link.click(),
    ])
})

test.only("E2E", async({page})=>
{

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill("mudake.raj@gmail.com");
  await page.locator("#userPassword").fill("Mudake@12");
  await page.locator("[value='Login']").click();
  await page.locator("//i[@class='fa fa-shopping-cart']").nth(2).click();
  await expect(page.locator("//h3[text()='ADIDAS ORIGINAL']").toContainText("ADIDAS ORIGINAL"));



})