
import { Given, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { clear } from "node:console";
import { time } from "node:console";
import { Browser, chromium, firefox, Page, webkit, } from "playwright/test";

let browser: Browser, page: Page
let context
let file1 = 'webElementLevelScreenshot.png'

Given('I launching the Browser', async function () {

    browser = await chromium.launch({

        headless: false,

        args: ['--start-maximized']

    }

    );
    context = await browser.newContext({

        viewport: null
    })

    page = await context.newPage();
});

Given('I launching the Browser in firefox', async function () {

    browser = await firefox.launch({

        headless: false,

        args: ['--start-maximized']

    }

    );
    context = await browser.newContext({

        viewport: null
    })

    page = await context.newPage();
});

Given('I launching the Browser in safari', async function () {

    browser = await webkit.launch({

        headless: false,

        args: ['--start-maximized']

    }

    );
    context = await browser.newContext({

        viewport: null
    })

    page = await context.newPage();
});

Given('I launching the Browser in headless browser', async function () {

    browser = await chromium.launch({

        headless: true,

        args: ['--start-maximized']

    }

    );
    context = await browser.newContext({

        viewport: null
    })

    page = await context.newPage();

});

console.log("===================facebook====================")

Then('I am launching the facebook application', async function () {
    await page.goto('https://www.facebook.com/');
});

Then('I close the browser', async function () {
    await page.close()
});

console.log("===================orangehrmlive====================")

Then('I am launching the orangehrmlive application', async function () {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
});

console.log("===================testautomationpractice====================")

Then('I am launching the test automation practice application', async function () {
    await page.goto('https://testautomationpractice.blogspot.com/');
});

Then('I verify Playwright Locators', async function () {

    console.log("======getbyplaceholder========")

    await page.getByPlaceholder('Enter Name').fill('Quality')

    await page.getByPlaceholder('Enter EMail').fill('Quality@email.com')

    console.log("======getbyText========")

    await page.getByText('START').click()

    await page.getByText('STOP').click()

    console.log("======getbyRole========")

    //await page.getByRole

    await page.getByRole('button', { name: 'START' }).click()

    await page.getByRole('button', { name: 'STOP' }).click()

    await page.getByRole('checkbox', { name: 'Sunday ' }).click()

    await page.getByRole('checkbox', { name: 'Monday ' }).click()

    await page.getByRole('textbox', { name: 'Enter Phone ' }).type('8008210229')

});

Then('I verify Playwright Locators part2', async function () {

    await page.goto('https://parabank.parasoft.com/parabank/index.htm')
    console.log("======getByAltTextr========")
    //await page.getByAltText('attribute value of hte placeholder').method()
    await page.getByAltText('ParaBank').click()

    console.log("======getByTitle========")
    await page.getByTitle('ParaBank').click()

    console.log("======getByLabel========")

    await page.goto('https://login.salesforce.com/')
    console.log("======getByLabel========")
    await page.getByLabel('Username').fill('quality')

    await page.getByLabel('username').fill('venugopal')

    await page.locator('#Login').click()
    await page.goBack()

    await page.locator('[name="Login"]').click()

    await page.getByTestId('submit')
    await page.getByTestId('submit-button').click()

});

Then('I verify selenium Locators', async function () {
    console.log('==========absolute xpaths=================')
    await page.getByPlaceholder('Enter EMail').fill('venugopal222')

    //await page.locator('/html/body/div[4]/div[2]/div[2]/div[2]/div[2]/div[2]/div[2]/div/div[4]/div[1]/div/div/div[1]/div[1]/div/div/div/div/div[2]/div[1]/input[1]').fill('venugopal')
    await page.locator('xpath=/html/body/div[4]/div[2]/div[2]/div[2]/div[2]/div[2]/div[2]/div/div[4]/div[1]/div/div/div[1]/div[1]/div/div/div/div/div[2]/div[1]/input[1]').fill('something');

    console.log('==========realitive xpaths=================')
    await page.locator("//label[@for='male']").click()
})

Then('I verify selenium xpath Locators', async function () {

    console.log('========== contian xpath mathod =================')

    //await page.locator(contian[@attributename='attributevalue'] )
    await page.locator("//input[contains(@id,'name')]").fill('sunday')

    await page.locator("//*[contains(@id,'name')]").fill('sunday2')

    await page.locator("//input[contains(@placeholder,'EMail')]").fill('sunday1')

    console.log('==========realitive xpaths=================')
    await page.locator("//label[@for='male']").click()

    console.log('========== starts-with xpath mathod =================')
    await page.locator("// *[starts-with(@placeholder,'Enter')]").last().fill('Last')
    await page.locator("//*[starts-with(@placeholder,'Enter')]").first().fill('First')

    await page.locator("//*[starts-with(@id,'text')]").fill('Text Adderess')

    console.log('==========text xpaths methods=================')

    var text = await page.locator("//h2[text()='Alerts & Popups']").innerText()

    console.log("the inner textt", text)

    text = await page.locator("//*[text()='Alerts & Popups']").innerText()

    console.log("the inner textt", text)

    text = await page.locator("//*[contains(text(),'Alerts & Popups')]").innerHTML()

    console.log("the inner textt", text)

    text = await page.locator("//*[starts-with(text(),'Alerts & Popups')]").innerHTML()

    console.log("the inner textt", text)

    console.log('==========Xpath Axes=================')

    var parentdivcount = await page.locator("//input[@id='female']//parent::div").all()

    console.log("parent count is:", parentdivcount.length)

    console.log('========== ancestor   =================')

    var ancestordivcount = await page.locator("//input[@id='female']//ancestor::div").all()

    console.log("ancestordivcount count is:", ancestordivcount.length)

    console.log('========== preceding  =================')

    var precedingdivcount = await page.locator("//input[@id='sunday']//preceding::div").all()

    console.log("precedingdivcount count is:", precedingdivcount.length)

    precedingdivcount = await page.locator("//input[@id='sunday']//preceding::input").all()

    console.log("precedingdivcount count is:", precedingdivcount.length)

    precedingdivcount = await page.locator("//input[@id='sunday']//preceding::label").all()

    console.log("precedingdivcount count is:", precedingdivcount.length)

    console.log('========== child  =================')

    var childdivcount = await page.locator("//input[@id='sunday']//child::label").all()

    console.log("childdivcount count is:", childdivcount.length)

    await page.locator("//*[@class='form-group']//child::input[@type='text']").first().fill('venu0000000')

    await page.locator("//*[@class='form-group']//child::input[@type='text']").last().fill('gopal0000000')
    await page.locator("//*[@class='form-group']//child::input[@type='text']").nth(1).fill('gopal0000000@gmail.com')

    var childdivcount = await page.locator("//input[@id='sunday']//child::label").all()

    console.log("childdivcount count is:", childdivcount.length)

    console.log('========== descendant  =================')

    await page.locator("//*[@class='form-check form-check-inl ine']//descendant::input[@type='checkbox'] ")

    console.log('========== following =================')

    var followingdivcount = await page.locator("//*[@class='form-check form-check-inline']//following::input[@type='checkbox'] ").all()

    console.log("followingdivcount count is:", followingdivcount.length)

    var followingsiblingdivcount = await page.locator("//*[@class='form-check form-check-inline']// following-sibling::input[@type='checkbox']").all()

    console.log(" followingsiblingdivcount count is:", followingsiblingdivcount.length)

    setDefaultTimeout(60000);

})

/* Relative Xpath Axes:

1) parent

2) ancestor

3) preceding

4) child

5) descendant

6) following

7) following-sibling */

Then('I verify playwright methods', async function () {

    console.log("================ refresh the page ==========================")
    await page.reload()

    /*
        console.log("================ refresh the page ==========================")
        await page.getByText('New Tab').scrollIntoViewIfNeeded()
    
        console.log("================  click page web element   ==========================")
        await page.waitForTimeout(3000)
    
        await page.getByText('New Tab').click()
        await page.bringToFront()
    
        console.log("================ fill the text box  web element   ==========================")
        await page.getByPlaceholder('Enter Name').fill('venugpal enter name')
        await page.getByPlaceholder('Enter EMail').fill('venugpal@getMaxListeners.comEnter EMail')
    
        console.log("================ all()  ==========================")
    
    
        var allcountfollowing = await page.locator('//*[@class="form-check form-check-inline"]//following::input[@type="checkbox"]').all()
        console.log(" allcountfollowing count is:", allcountfollowing.length)
    
        console.log("================ Title()  ==========================")
        console.log(await page.title())
    
        console.log("================ url()  ==========================")
        console.log(await page.url())
    
        console.log("================ clear()  ==========================")
    
        await page.locator("//input[@id='field1']").scrollIntoViewIfNeeded()
        await page.waitForTimeout(2000)
    
        await page.locator("//input[@id='field1']").clear
    
        await page.waitForTimeout(2000)
        await page.locator("//input[@id='field1']").fill('clear and enterd new text')
    
        console.log("================ get the text innertext ()  ==========================")
    
    
        var getthewebelementinnertext2 = await page.locator("//h2[text()='Alerts & Popups']").innerText()
        console.log("getthewebelementinnertext2 is : ", getthewebelementinnertext2)
    
    
        console.log("================ get the text innertext innerhtml ()  ==========================")
    
    
        var text2 = await page.locator("//*[contains(text(),'Alerts & Popups')]").innerHTML()
        console.log("getthewebelementinnerhtml is : ", text2)
    
    
    
        console.log("================right click of the webelement  ()  ==========================")
    
        await page.locator(".wikipedia-search-wiki-link").scrollIntoViewIfNeeded
        await page.locator(".wikipedia-search-wiki-link").click({ button: 'right' })
    
     */
    /* console.log("================ more then one web element()  ==========================")

    var getthewebelementinnertext3 = await page.locator("//*[@class='title']").allInnerTexts()

    console.log("allinnertext is:", getthewebelementinnertext3.length)

    for (let i = 0; i < getthewebelementinnertext3.length; i++) {
        console.log(getthewebelementinnertext3[i])
    }

    var getthewebelementinnertext4 = await page.locator("//*[@class='form-check-label']").allInnerTexts()

    console.log("allinnertext is:", getthewebelementinnertext4.length)

    for (let i = 0; i < getthewebelementinnertext4.length; i++) {
        console.log(getthewebelementinnertext4[i])
    }

    var getthewebelementinnertext4 = await page.locator("//*[#id='form-check-label']").allTextContents()

    console.log("allinnertext is:", getthewebelementinnertext4.length)

    for (let i = 0; i < getthewebelementinnertext4.length; i++) {
        console.log(getthewebelementinnertext4[i])
    }
 */

    /*    console.log("================ drag and drop  web element()  ==========================")
       var firstwebele1 = await page.locator('#draggable')
   
       var sceondwebele2 = await page.locator('#droppable')
   
       await firstwebele1.dragTo(sceondwebele2)
   
    */
    console.log("================and method web element()  ==========================")

    await page.locator('#phone').and(page.getByRole('textbox', { name: 'phone' })).fill('7331174136')
    await page.locator('#textarea').and(page.locator('//*[@id="textarea"]')).fill(" using and with playwright and selenium")

    console.log("================db clicck method web element()  ==========================")

    await page.getByText("start").scrollIntoViewIfNeeded

    await page.waitForTimeout(2000)
    await page.getByText("start").dblclick()

})

Then('I verify playwright methods part2', async function () {

    console.log("================ refresh the page ==========================")
    await page.reload()

    console.log("================ isVisible the page ==========================")

    var visiable = await page.locator('#female').isVisible()

    if (visiable == true) {
        await page.locator('#female').click()

    }

    console.log("================   the page ==========================")

    var hidden = await page.locator('#sunday').isHidden()

    console.log("================ isEditable the page ==========================")

    var editable = await page.locator("//input[contains(@value,'Hello World!')]").isEditable()

    if (editable == true) {

        await page.locator("//input[contains(@value,'Hello World!')]").fill("venugoaplllllllllll")
    }

    console.log("================ isChecked  the page ==========================")

    var checked = await page.locator('#sunday').isChecked()

    if (checked == false) {

        // await page.locator('#sunday').Checked()

        await page.locator('#sunday').setChecked(true)
    }

    checked = await page.locator('#sunday').isChecked()

    /*   if (checked == true) {
  
  
          await page.waitForTimeout(2000)
          await page.locator('#sunday').setChecked(false)
      }
   */
    if (checked == true) {

        await page.waitForTimeout(2000)
        await page.locator('#sunday').uncheck()
    }

    /* 
       isChecked
       isDisabled
       isEditable
       isEnabled
       isHidden
       isVisible
       ifelse
       allInnerTexts
       setInputFiles
    */

})

Then('I verify playwright methods part4', async function () {

    console.log("================ refresh the page ==========================")
    await page.reload()

    console.log("================ clear the page ==========================")
    await page.locator('//input[@id="field1"]'), clear()

    console.log("================ how many type we have to insert  the page ==========================")

    await page.locator('//input[@id="field1"]').scrollIntoViewIfNeeded()

    await page.locator('//input[@id="field1"]').fill('venugopalllll')

    await page.locator('//input[@id="field1"]').type('typegopalllll')

    await page.locator('//input[@id="field1"]').fill('')
    await page.locator('//input[@id="field1"]').fill('fillgopalllll')

    await page.locator('//input[@id="field1"]').press('Control+A')

    await page.keyboard.press('Delete')
    await page.keyboard.press('Control')

    await page.keyboard.insertText('fillgopalllll')

    console.log("================  pressSequentially  ==========================")

    await page.locator('//input[@id="field1"]').pressSequentially('good morning ')

    await page.locator('//input[@id="field1"]').pressSequentially('every one ')

    console.log("================  drrop down  ==========================")

    let ColorsDropdown = await page.locator('#colors')

    await ColorsDropdown.scrollIntoViewIfNeeded()

    await ColorsDropdown.selectOption('Red')

    await ColorsDropdown.selectOption('Green')

    await ColorsDropdown.selectOption('Yellow')

    await ColorsDropdown.selectOption(['Yellow', 'Red', 'Green'])

    await ColorsDropdown.selectOption({ index: 3 })

    await ColorsDropdown.selectOption([{ index: 3 }, { index: 1 }, { index: 0 }])

    console.log("================  drrop down country ==========================")

    let CountryDropdown = await page.locator('#country')

    await CountryDropdown.scrollIntoViewIfNeeded()

    console.log("================ Screen shot ==========================")

    console.log("================Screen shot webb element  ==========================")

    await page.getByPlaceholder('Enter Name').fill('screen shot')

    await page.getByPlaceholder('Enter Name').screenshot({ path: 'WebElementLevelScreenshot.png' })

    console.log("================2nd way taking  screen level  Screen shot  ==========================")

    await page.screenshot({ path: './PlaywrightAutomationCode/Screenshots/UptoScreenLength.jpg' })

    console.log("================3rd way taking  screen level  Screen shot  ==========================")

    await page.screenshot({ path: './PlaywrightAutomationCode/Screenshots/Fullpage.jpg', fullPage: true })

    /* 
        console.log("================ single upload a file  ==========================")
    
        await page.locator('#singleFileInput').scrollIntoViewIfNeeded()
    
    
        await page.locator('#singleFileInput').setInputFiles('WebElementLevelScreenshot.png')
        await page.locator('#singleFileInput').click()
    
    
        console.log("================ Multiple upload a file  ==========================")
    
    
        await page.locator('#multipleFilesInput').setInputFiles([file1, './PlaywrightAutomationCode/Screenshots/Fullpage.jpg',
            "C:\\Users\\venug\\Desktop\\7ambatch_playwright\\PlaywrightAutomationCode\\Screenshots\\UptoScreenLength.jpg"])
    
        await page.locator("//*[text()='Upload Multiple Files']").click()
     */

})

Given('Generate dates', async function () {

    const todaysDate = new Date()

    console.log('todaysDate is:', todaysDate)

    const todaysdateInIst = todaysDate.toLocaleDateString()
    console.log('todaysDate is:', todaysdateInIst)

    let pastdate = new Date(todaysDate)
    pastdate.setDate(pastdate.getDate() - 10)
    const pastdateInIst = pastdate.toLocaleDateString()
    console.log('past date', pastdateInIst)

    let futuredate = new Date(todaysDate)
    futuredate.setDate(futuredate.getDate() + 48)
    let futuredaeInIst = futuredate.toLocaleDateString
    console.log('futuredate', futuredaeInIst)

    const CompleteMonth = todaysDate.toLocaleDateString('en-us', { month: "long" })
    console.log(CompleteMonth)

    const shorteMonth = todaysDate.toLocaleDateString('en-us', { month: "short" })
    console.log(shorteMonth)

    const year = todaysDate.getFullYear()
    const month = todaysDate.getMonth() + 1
    const date = todaysDate.getDate()

    console.log(year, '-', month, '-', date)

})

Then('I verify web table in static way', async function () {

    let webTable = await page.locator('#BookTable').isVisible()
    if (webTable == true) {

        console.log("the webtable is visiable")

        let expectedText = "Animesh"
        let actualText = await page.locator("//*[@name='BookTable']/tbody/tr[4]/td[2]").innerText()
        if (expectedText == actualText) {
            console.log(expectedText, "the is diaplayed in the web table  ")
        }
        else {

            console.log(expectedText, "the is not diaplayed in the web table  ")

        }

    }

    else {

        console.log('the webtable is Not visiable')
    }
})

Then('I verify web table in static way2', async function () {

    let webTable = await page.locator('#BookTable').isVisible()
    if (webTable == true) {

        console.log("the webtable is visiable")

        let expectedText = "Amod"
        let actualText = await page.locator("//*[@name='BookTable']/tbody/tr[4]/td[2]").innerText()
        if (actualText == expectedText) {
            console.log(expectedText, "the is diaplayed in the web table  ")
        }
        else {

            console.log(expectedText, "the is not diaplayed in the web table  ")

        }

    }

    else {

        console.log("the webtable is Not visiable")
    }
})

Then('I verify web table in dyanmic way', async function () {

    let webTable = await page.locator('#BookTable').isVisible()
    if (webTable == true) {

        console.log("the webtable is visiable")

        await page.locator("//*[@name='BookTable']").scrollIntoViewIfNeeded()
        let row = await page.locator("//*[@name='BookTable']/tbody/tr").all()
        if (row.length > 0) {
            console.log("web table have row ")

            for (let i = 2; i < row.length; i++) {
                let columns = await page.locator("//*[@name='BookTable']/tbody/tr[" + i + "]/td ").all()
                if (columns.length > 0) {
                    for (let j = 1; j <= columns.length; j++) {

                        let expectedText = "Amod"
                        let actualText = await page.locator("//*[@name='BookTable']/tbody/tr'+i+']['+j+']").innerText()
                        if (actualText == expectedText) {
                            console.log(expectedText, "the is diaplayed in the web table row", i, "column ", j)
                        }
                        else {

                            console.log(expectedText, "the is not diaplayed in the web table  ")

                        }

                    }

                }

                else {
                    console.log("web table doesnt have columns")
                }
            }

        }
        else {

            console.log("web table have dont have row ")

        }
    }
    else {

        console.log("the webtable is Not visiable")
    }
})

Then('I verify playwright filters', async function () {
    await page.goto('https://testautomationpractice.blogspot.com/')
    console.log("=============== 1st way ===========")

})

Then('I verify playwright filters', async function () {

    await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('username').fill('standard_user')
    await page.getByPlaceholder('Password').fill('secret_sauce')
    await page.locator('#login-button').click()
    await page.locator('.inventory_item').click()

    await page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: 'add-to-cart-sauce-labs-backpack ' }).click()

    await page.waitForTimeout(2000)

    await page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Fleece Jacket' }).getByRole('button', { name: 'name="add-to-cart-sauce-labs-fleece-jacket' }).click()

    await page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Onesie' }).getByRole('button', { name: 'add-to-cart-sauce-labs-onesie' }).click()

    await page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: 'Remove ' }).click()

    await page.waitForTimeout(2000)

    await page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Fleece Jacket' }).getByRole('button', { name: 'Remove' }).click()

    await page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Onesie' }).getByRole('button', { name: 'aRemove' }).click()

})

Then('I verify shadow DOM', async function () {

    await page.goto('https://selectorshub.com/xpath-practice-page/')
    await page.locator('#userName').locator('#kils').scrollIntoViewIfNeeded()
    await page.locator('#userName').locator('#kils').fill('Quality')

    await page.locator('#userName').locator('#app2').locator('#pizza').fill('Good morning')

})


/* 

waitForEvent(): it is for th
waitForNavigation(): this
waitForURL(): this metho

waitForRequest()
WaitForResponse()

 

(method) Page.waitForEvent(event: "close" ...

waitForLoadState
waitForRequest
waitForResponse
waitForSelector
waitForTimeout
waitForURL
waitForNavigation

waitForEvent
waitForFunction


 */




Then('I verify playwright Waits', async function () {

    await page.goto('https://www.facebook.com')

    console.log("==========wait For Timeout==========")

    await page.waitForTimeout(15000)


    await page.locator('//*[@name="email"]').fill('quality')

    await page.waitForTimeout(3000)

    await page.locator(' //*[@name="pass"]').fill('password')

    await page.waitForTimeout(3000)





})

2)

v

https://github.com/

Repository:

Git installation:
1) Download git: local system
https://git-scm.com/downloads/win

Calibri (Body)
Create git hub account: remote system
BIU

v

12

A

A^ AY