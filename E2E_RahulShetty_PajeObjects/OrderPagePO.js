module.exports = class OrderPagePO
{
    constructor(page)
    {
        this.page = page
        this.myOrderButton = page.locator("button[routerlink*='myorders']")
        this.orderLists = page.locator("//tbody/tr")
    }

    async checkOrder(orderID)
    {
        await this.myOrderButton.click()

        await this.page.locator(".table").waitFor()

        // console.log(orderIDLists)

        for(let i = 0; i<await this.orderLists.count(); i++)
        {
            if(await this.orderLists.nth(i).locator("th").textContent() == orderID)
            {
                await this.orderLists.nth(i).locator("//td/button[text()='View']").click()
                break
            }
            // console.log(await orderIDLists.nth(i).locator("th").textContent())
        }
    }
}