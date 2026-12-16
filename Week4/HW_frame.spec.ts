import {test, expect} from '@playwright/test'

test('Frame Locator', async({page})=>{
    await page.goto('https://leafground.com/frame.xhtml');

   let newFrame = page.frameLocator('(//iframe[@src="default.xhtml"])[1]');
   await newFrame.getByRole('button', {name:"Click Me", exact:true}).first().click();

   await expect(newFrame.getByRole('button', {name:'Hurray! You Clicked Me.'})).toBeVisible();

   let countFrame = page.frames().length;
   console.log(countFrame);

   let newFrame1 = page.frameLocator('(//iframe[@src="page.xhtml"])[1]');
   let innerFrame = newFrame1.frameLocator('(//iframe[@src="framebutton.xhtml"])[1]');

    await innerFrame.getByRole('button', {name:"Click Me", exact:true}).last().click();

   await expect(newFrame.getByRole('button', {name:'Hurray! You Clicked Me.'})).toBeVisible();


    
})