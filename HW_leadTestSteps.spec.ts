import {test} from '@playwright/test'

test('Lead Test Steps', async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/main');

    //Login portal
    await page.getByRole('textbox',{name:'username'}).fill('Demosalesmanager');
    await page.getByRole('textbox', {name:'password'}).fill('crmsfa');
    await page.getByRole('button', {name:'Login'}).click();

    //Click CRM/SFA      
    await page.getByRole('link', {name:'CRM/SFA'}).click();

    //Creating Leads
    await page.getByRole('link', {name:'leads'}).click();
    await page.getByRole('link', {name:'Create Lead'}).click();
    await page.locator('input[id="createLeadForm_companyName"]').fill('Testleaf');
    await page.locator('input[id="createLeadForm_firstName"]').fill('Saravanan');
    await page.locator('input[id="createLeadForm_lastName"]').fill('Sundarrajan');
    await page.locator('input[id="createLeadForm_personalTitle"]').fill('Salesforce');
    await page.locator('input[id="createLeadForm_generalProfTitle"]').fill('Test');
    await page.locator('input[id="createLeadForm_annualRevenue"]').fill('200000');
    await page.locator('input[id="createLeadForm_departmentName"]').fill('Sales');
    await page.locator('input[id="createLeadForm_primaryPhoneNumber"]').fill('7708870208');
    await page.locator('input[class="smallSubmit"]').click();


})