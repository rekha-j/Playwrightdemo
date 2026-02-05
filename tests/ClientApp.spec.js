const{test, expect}=require('@playwright/test')
test.only('Client App Login', async({page})=>{
    const productName='ADIDAS ORIGINAL';
    const products= page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("mkarishma0211@gmail.com");
    await page.locator("#userPassword").fill("Karishma@1234");
    await page.locator("#login").click();
    //await page.locator("[value='Login']").click();
    await page.waitForLoadState("networkidle");
    await page.locator(".card-body b").first().waitFor();
    const titles= await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count= await products.count();
    for(let i=0; i<count; i++){
        if(await products.nth(i).locator("b").textContent()===productName){
            await products.nth(i).locator("text=Add To Cart").click();
            //await products.nth(i).getByText(' Add To Cart').click();
            break;
        
        }

    }
    await page.locator("li [routerlink*='cart']").click();

    /*await page.locator("div li").waitFor();
    if there are multiple items then we will get error  Error: locator.waitFor: Error: strict mode violation: locator('div li') resolved to 4 elements
    */
   //await page.locator("div li").waitFor();
   await page.locator("div li").first().waitFor();
   const ItemAddedToCart=page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
   expect(ItemAddedToCart).toBeTruthy();
   await page.locator("text=Checkout").click();
   await page.locator("[placeholder='Select Country']").pressSequentially("IN");

   //await page.locator("[placeholder='Select Country']").pressSequentially("ind",{delay:200});
   const dropdown= page.locator(".ta-results");
   await dropdown.waitFor();
   const OptionsCount=await page.locator(".ta-results button").count();
   //   const OptionsCount=await dropdown.locator("button").count();



   console.log(OptionsCount);
   for(let i=0; i<OptionsCount; i++){
    let text= await dropdown.locator("button").nth(i).textContent();
    if(text.trim()==="India"){
        await dropdown.locator("button").nth(i).click();
        break;
    }



   }
  await expect(page.locator(".user__name [type='text']").first()).toHaveText("mkarishma0211@gmail.com");
  await page.locator(".action__submit").click();
  await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  const orderId= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  console.log(orderId);

  await page.locator("button[routerlink='/dashboard/myorders']").click();
  //await page.getByRole('button', { name: 'ORDERS' }).click();
  await page.locator("tbody tr").first().waitFor();
  const rows= await page.locator("tbody tr");
  await page.locator("tbody tr").first().waitFor();

  const rowsCount= await page.locator("tbody tr").count();
  console.log(rowsCount);


  for(let i=0; i<rowsCount; i++){
    const rowOrderId= await rows.nth(i).locator("th").textContent();
    console.log(rowOrderId);
    if(orderId.includes(rowOrderId.trim())){
        await rows.nth(i).locator("button").first().click();
        break;

    }
  }
  await page.pause();

  //page.locator("tbody tr")

})
