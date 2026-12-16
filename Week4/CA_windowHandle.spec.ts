import {test} from '@playwright/test'

test('Windlow Handlning', async({page, context})=>{
    
    await page.goto('https://leafground.com/window.xhtml;jsessionid=node01ap53d6mob9i1e9y0qbypulxv9334911.node0');

    
    

    //handling new child window
    //register the event listener and create the promise
    let newChildWindow = context.waitForEvent('page');
    
    //click action- triggers the new page
    await page.locator('//span[text()="Open"]').click();

    //resolve the promise and storing the new page/child page reference in another variable
    let childPage=await newChildWindow;

    let mainPageTitle = await page.title();
    console.log(mainPageTitle);

    let childPageTitle = await childPage.title();
    console.log(childPageTitle);

    let childPageURL = childPage.url();
    console.log(childPageURL);

    await childPage.getByPlaceholder('E-mail Address', {exact:true}).fill('saravanan@gmail.com');
    await childPage.getByPlaceholder('Write your message...', {exact:true}).fill('test message');
    await childPage.locator('//span[text()="Send"]').click();
    
})