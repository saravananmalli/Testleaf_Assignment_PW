//LoginNew_RedBus_Flipkart_MultipleContexts

import {test, chromium, webkit, expect} from 'playwright/test'

test("Red Bus and Flipkart in Edge and Webkit Browser Instances", async()=>{

    //edgeBrowser
    let edgeBrowser = await chromium.launch({channel:'msedge', headless:false});    
    let edgeContext = await edgeBrowser.newContext();
    let edgePage = await edgeContext.newPage();
    await edgePage.goto('https://www.redbus.in/');
    
    //Get Page Title and URL anmd print
    let edgePageTilte = await edgePage.title();
    let edgePageUrl = edgePage.url();
    console.log(edgePageTilte);
    console.log(edgePageUrl);

    

    //webkitBrowser
    let webkitBrowser = await webkit.launch({headless:false})
    let webkitContext = await webkitBrowser.newContext();
    let webkitPage = await webkitContext.newPage();
    await webkitPage.goto('https://www.flipkart.com/');

    //Get page Title and URL and print
    let webkitPageTitle = await webkitPage.title();
    let webkitPageUrl = webkitPage.url();
    console.log(webkitPageTitle);
    console.log(webkitPageUrl);

 
})