//Home_Assignment_Playwright_Locators

import {test} from 'playwright/test'

test('Playwright Locators HW', async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    
    await page.getByRole("link", {name: "Forgot login info?"}).click();
    await page.getByTitle('ParaBank', {exact:true}).click();
    await page.getByText('Locations',{exact:true}).nth(1).click();

    await page.locator("[data-toggle]").click();
    await page.getByRole('textbox', {exact:true}).fill('chennai');

})