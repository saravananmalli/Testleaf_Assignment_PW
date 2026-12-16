import {test,expect} from '@playwright/test'

test('Textboxes and assertions', async({page})=>{

    await page.goto('https://leafground.com/input.xhtml');
    await expect(page.getByRole('textbox', {name:'Disabled'})).toBeDisabled();
    await expect(page.getByRole('textbox', {name:'Babu Manickam'})).toBeEditable();
    await expect.soft(page.getByRole('textbox', {name:'Babu Manickam'})).toBeDisabled();

    await page.locator('[value="Can you clear me, please?"]').fill('Saravanan');
})