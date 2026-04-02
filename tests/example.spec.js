const{ test,expect }=require('@playwright/test');
//const { test, expect } = require ('@playwright/test');

test("Client App", async({page})=>
{
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill("mudake.raj@gmail.com");
  await page.locator("#userPassword").fill("Mudake@12");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState('networkidle');
  await page.locator(".card-body b").first().waitFor();
  const titles=await page.locator(".card-body b").allTextContents();
  console.log(titles);

  const products=await page.locator(".card-body");
  const count=await products.count();
  for(let i=0; i < count;i++)
  {
    if(await products.nth(i).locator("b").textContent()=="ZARA COAT 3")
    {
      await products.nth(i).locator("text= Add To Cart").click();
      break;
    }

  }

  await page.locator("[class='btn btn-custom']").nth(2).click();
  await page.locator("li").first().waitFor();
  expect(await page.locator(".items")).toBeTruthy();
  await page.locator("//button[text()='Checkout']").click();
  //await page.locator("[placeholder='Select Country']").click();
  await page.locator("[placeholder='Select Country']").pressSequentially("IND");
  await page.locator("//span/i[@class='fa fa-search']").nth(0).click();
  await page.locator("//a[@class='btnn action__submit ng-star-inserted']").click();
  expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  const orderID= await page.locator("//label[@class='ng-star-inserted']").textContent();
  await page.getByRole("button",{name:'Cart'}).click();
  //await page.locator("table").waitFor();
  const rows=await page.locator("//tr[@class='ng-star-inserted']").locator("th");

  for(let i=0;i<await rows.count();i++ )
  {
    const rowId=await rows.nth(i).locator("th").textContent();
    if(orderID.includes(rowId))
    {
      await rows.nth(i).locator(".btn-primary").click();
      break;
    }
  }
  
  await page.pause();

})