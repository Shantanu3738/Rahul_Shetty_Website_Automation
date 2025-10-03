const { Given, When, Then } = require('@cucumber/cucumber')

Given('we login to site using {string} and {string}', async function (username, password) {
   // Write code here that turns the phrase above into concrete actions
   const landingPage = this.poManager.getLoginPage()
   await landingPage.goToLandingPage("https://rahulshettyacademy.com/client")
   await landingPage.loginSite(username, password)
})

When('we add product {string} to cart', async function (productName) {
   // Write code here that turns the phrase above into concrete actions
   const dashboardPage = this.poManager.checkDashboardPage()
   await dashboardPage.addToCart(productName)
})

Then('we checkout the product after entering {string}', async function (country) {
   // Write code here that turns the phrase above into concrete actions
   const checkoutPage = this.poManager.checkoutOrderPage()
   await checkoutPage.checkoutProduct(country)
})

When('we confirm the order is placed', async function () {
   // Write code here that turns the phrase above into concrete actions
   const confirmationPage = this.poManager.confirmOrderPage()
   await confirmationPage.orderConfirmation()
   this.orderID = await confirmationPage.getOrderID()
})

Then('we check if order is present in Order Page', async function () {
   // Write code here that turns the phrase above into concrete actions
   const orderPage = this.poManager.getOrdersPage()
   await orderPage.checkOrder(this.orderID)
})