const {test} = require('@playwright/test');
const {expect}= require('@playwright/test');
test('My first playwright test', async({browser,page}) =>
{
   // const context=await browser.newContext();
   
   //const page=await context.newPage();
   const password= page.locator("[type='password']");
   const SignIn= page.locator("#signInBtn");
   const cardTitle= page.locator(".card-body a");
 await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
   console.log(await page.title());
   await page.locator('#username').fill("rahulshettyacademy");
   await page.locator("[type='password']").fill("Learning@830$3mK");
   await page.locator("#signInBtn").click();
    console.log (await page.locator("[style*='block']").textContent());
    //Error message validation
   // await expect(page.locator("[style*='block']")).toContainText('Incorrect');
  await password.fill("");
  await password.fill("Learning@830$3mK2");
  await SignIn.click();
  // we will get 4 elements it will fail
  // First element
   // console.log(await cardTitle.first().textContent());
   //2nd element 
  // console.log(await cardTitle.nth(2).textContent());
   // to get all value in list
  //console.log(await cardTitle.allTextContents());

  const allTitle= await cardTitle.allTextContents();
  console.log(allTitle);

});
//https://rahulshettyacademy.com/loginpagePractise/

//test('My context playwright test', async({browser}) =>
//{
//   const context=await browser.newContext();
//   const page=await context.newPage();
// await page.goto("https://google.com")
//console.log( await page.title());
 // await expect(page).toHaveTitle("Google");


//});