const {test, expect}=require('@playwright/test');
test('First Playwright tset',async ({page})=>
    {
        await page.goto("https://www.google.com/")
        console.log(await page.title());
        await expect(page).toHaveTitle("Google")


}

)
