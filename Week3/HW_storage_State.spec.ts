import {test, expect} from '@playwright/test'

    test.use({
        storageState:"Utils/tlCredential.json"
    })

test('Storage State - Skip Login', async({page})=>{

    //before storing session
    /* //login portal
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.getByRole('textbox', {name:"username"}).fill('demoCSR2');
    await page.getByRole('textbox', {name:"password"}).fill('crmsfa');
    await page.getByRole('button', {name:"login"}).click();

    //storage state
    await page.waitForTimeout(3000);
    await page.context().storageState({path: 'Utils/tlCredential.json'})  */

    
    //after storing session
    await page.goto('https://leaftaps.com/opentaps/control/login;jsessionid=85F5118CD2F9CA53AF99718729D7E86B.jvm1');

    /* let pageTitle = await page.title();
    let pageUrl =  page.url();

    if(pageTitle === 'Leaftaps - TestLeaf Automation Platform' && pageUrl.startsWith ('https://leaftaps.com/opentaps/control/login')){
        console.log('Page Title and URL Works')
    }else{
        console.log('Page Title and Link not wokring')
    } */

    await expect(page).toHaveTitle('Leaftaps - TestLeaf Automation Platform');
    await expect(page).toHaveURL('https://leaftaps.com/opentaps/control/login;jsessionid=85F5118CD2F9CA53AF99718729D7E86B.jvm1')
    


})