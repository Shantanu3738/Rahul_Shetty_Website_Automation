module.exports = class DashboardPO
{
    constructor(page)
    {
        this.page = page
        this.itemBody = page.locator(".card-body")
        this.cartButton = page.locator("button[routerlink*='cart']")
        this.checkoutButton = page.locator("text='Checkout'")

    }

    async addToCart(productName)
    {
        for(let i =0; i< await this.itemBody.count(); i++)
            {
                if(await this.itemBody.nth(i).locator("b").textContent() === productName)
                    {
                        await this.itemBody.nth(i).locator("button:has-text('Add To Cart')").click()
                        break;
                    }
            }

        await this.cartButton.click()
        
        await this.page.locator(".items").waitFor()

        await this.checkoutButton.click()

        //Going to Checkout page and confirming the order
        await this.page.locator(".details__user").waitFor()

    }
    
}