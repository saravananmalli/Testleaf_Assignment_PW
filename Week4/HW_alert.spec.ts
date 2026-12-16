import {test, expect} from '@playwright/test'

test('Alert Module', async({page})=>{

    await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm');
    //await page.frameLocator('//iframe[@src="default.xhtml"]').locator('#Click').click()

    page.on('dialog', async(alert)=>{
        let alertmessage = alert.message();
        console.log(alertmessage);
        await alert.accept();
        
    })
    
    let framedata = page.frameLocator('(//iframe["#iframeResult"])[1]');
    await framedata.locator('//button[text()="Try it"]').click();
    await expect(framedata.locator('//p[text()="You pressed OK!"]')).toBeVisible();
   
    
    
})