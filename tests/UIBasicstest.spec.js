const {test, expect}=require('@playwright/test');
test('First Playwright tset',async ({browser})=>
    {
        const context= await browser.newContext();
        const page=await context.newPage();
        await page.goto("https://www.google.com/")

}
);

test('Login', async ({page})=>
    {
        await page.goto("https://bookcart.azurewebsites.net/login");
        await page.locator("//input[@id='mat-input-0']").fill("renusingh");
        await page.locator("[type='password']").fill("Renu@1234");
        await page.locator("//span[text()='Login']").click()

    }
)





