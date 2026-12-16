import {test} from '@playwright/test'

test('Dropdowns Using Different Selection Methods', async({page})=>{

    await page.goto('https://www.telerik.com/contact');
    
    //await page.selectOption('#Dropdown-1', 'General Inquiries');
    await page.locator('#Dropdown-1').selectOption({value:'General Inquiries'});
    await page.locator('#Dropdown-2').selectOption({label:'DevCraft'});
    await page.locator('#Country-1').selectOption({index:2})

})