const LandingPagePO = require('../E2E_RahulShetty_PajeObjects/LandingPagePO')
const DashboardPO = require('../E2E_RahulShetty_PajeObjects/DashboardPagePO')
const CheckoutPagePO = require('../E2E_RahulShetty_PajeObjects/CheckoutPagePO')
const ConfirmationPagePO = require('../E2E_RahulShetty_PajeObjects/ConfirmationPagePO')
const OrderPagePO = require('../E2E_RahulShetty_PajeObjects/OrderPagePO')
module.exports = class POManager
{
    constructor(page)
    {
        this.page = page
        this.landingPage = new LandingPagePO(page)
        this.dashboardPage = new DashboardPO(page)
        this.checkoutPage = new CheckoutPagePO(page)
        this.confirmationPage = new ConfirmationPagePO(page)
        this.orderPage = new OrderPagePO(page)
    }

    getLoginPage()
    {
        return this.landingPage
    }

    checkDashboardPage()
    {
        return this.dashboardPage
    }

    checkoutOrderPage()
    {
        return this.checkoutPage
    }

    confirmOrderPage()
    {
        return this.confirmationPage
    }

    getOrdersPage()
    {
        return this.orderPage
    }

    
}