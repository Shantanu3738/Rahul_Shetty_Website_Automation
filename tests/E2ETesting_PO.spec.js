const {test, expect} = require('@playwright/test')
const POManager = require('../E2E_RahulShetty_PajeObjects/POManager')
const dataSet = JSON.parse(JSON.stringify(require('../Utils/ProductDetails.json')))
let page

test.beforeAll(async ({browser})=>
{
    const context = await browser.newContext()
    page = await context.newPage()
})

test(`@Web Order Placement for ${dataSet.productName}`, async ()=>
{
    const poManager = new POManager(page)
    const landingPage = poManager.getLoginPage()
    await landingPage.goToLandingPage("https://rahulshettyacademy.com/client")
    await landingPage.loginSite(dataSet.userEmail, dataSet.password)

    const dashboardPage = poManager.checkDashboardPage()
    await dashboardPage.addToCart(dataSet.productName)

    const checkoutPage = poManager.checkoutOrderPage()
    await checkoutPage.checkoutProduct(dataSet.country)

    const confirmationPage  = poManager.confirmOrderPage()
    await confirmationPage.orderConfirmation()
    const orderID = await confirmationPage.getOrderID()

    const orderPage = poManager.getOrdersPage()
    await orderPage.checkOrder(orderID)

    // await page.pause()

})