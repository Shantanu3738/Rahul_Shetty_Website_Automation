module.exports = class CheckoutPagePO
{
    constructor(page)
    {
        this.page = page
        this.countryLabel = page.locator("[placeholder*='Country']")
        this.submitButton = page.locator("[class*='submit']")
    }

    async checkoutProduct(country)
    {
        //[placeholder*='Country']
        await this.countryLabel.pressSequentially("ind",{delay:150})
        await this.page.locator("button[type='button'] span").first().waitFor()
        const countryDropdown = await this.page.locator("button[type='button']")

        const countryCount = await countryDropdown.count()

        for(let i=0; i<countryCount; i++)
        {
            let countryName = await countryDropdown.nth(i).locator("span").textContent()
            if(countryName.trim() === country)
            {
                await countryDropdown.nth(i).click()
                break
            }
        }

        await this.submitButton.click()

        //Order Placed page assertion
        await this.page.locator("h1").waitFor()

    }
    
}