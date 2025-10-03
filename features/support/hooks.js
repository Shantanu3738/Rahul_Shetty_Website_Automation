const { Before, After, BeforeStep, AfterStep, Status } = require("@cucumber/cucumber")
const playwright = require('@playwright/test')
const POManager = require('../../E2E_RahulShetty_PajeObjects/POManager')
const path = require("path")

//executes before every Scenario
Before(async function () {
    const browser = playwright.chromium.launch(
        {
            headless: false
        }
    )
    const context = await (await browser).newContext()
    this.page = await context.newPage()
    this.poManager = new POManager(this.page)

})

//executes after every Scenario
After(async function () {

})

//executes before every step in Scenario like before Given, before When and like wise for AfterStep(async function(){})
BeforeStep(async function()
{

})

AfterStep(async function({result})
{
    if(result.status === Status.FAILED)
        await this.page.screenshot({path: 'screenshot.jpg'})
})

