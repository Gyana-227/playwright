const {test} = require ('@playwright/test');
 const {expect} = require ('@playwright/test');
test ('MY website Title3', async({browser,page}) =>
{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
console.log(await page.title());
/*
await page.locator("a.btn1").click();
await page.locator("#firstName").fill("Gyana");
await page.locator("#lastName").fill("Das");
await page.locator("#userEmail").fill("gyana.se@gmail.com");
// await page.locator(".mt-3 ng-untouched ng-pristine ng-valid").click();
*/

await page.locator("#userEmail").fill("gyana.se@gmail.com");
await page.locator("#userPassword").fill("Gyana@123");
await page.locator("#login").click();
console.log(await page.getByText("ADIDAS ORIGINAL"));
await page.waitForLoadState('networkidle');
console.log (await page.locator(".card-body b").allTextContents());
console.log (await page.locator(".card-body b").first().textContent()); // location parent tagname then space next tag name



}




)

