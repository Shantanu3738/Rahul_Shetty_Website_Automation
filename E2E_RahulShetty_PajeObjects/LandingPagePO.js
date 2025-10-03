module.exports = class LandingPagePO
{
    constructor(page)
    {
        this.page = page
        this.userEmail = page.locator("input#userEmail")
        this.password = page.locator("input[type='password']")
        this.submit = page.locator(".btn")
    }

    async goToLandingPage(url)
    {
        await this.page.goto('https://rahulshettyacademy.com/client/')
    }

    async loginSite(userEmail, password)
    {
        await this.userEmail.fill(userEmail)
        await this.password.fill(password)
        await this.submit.click()
        
        await this.page.locator(".card-body b").first().waitFor();
    }
    
}