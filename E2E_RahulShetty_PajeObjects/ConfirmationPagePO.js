module.exports = class ConfirmationPagePO
{
    constructor(page)
    {
        this.page = page
    }

    async orderConfirmation()
    {
        const confirmedMessage = await this.page.locator("h1").textContent()
        console.log(confirmedMessage)
    }

    async getOrderID()
    {
        const orderID = await this.page.locator("label[class*='star']").textContent()
        return orderID
    }
}