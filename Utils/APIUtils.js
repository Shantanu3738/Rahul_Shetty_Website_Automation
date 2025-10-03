module.exports = class APIUtils
{
    constructor(apiContext, loginPayload)
    {
        this.apiContext = apiContext
        this.loginPayload = loginPayload
    }

    async getToken()
    {
        const apiResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                   data: this.loginPayload,
                   headers: {
                    'Content-Type': 'application/json'
                   }
                }
            )
        
            //convert the response we get from making the api call to json so to extract essential information
            const apiResponseJson = await apiResponse.json()
        
            //get the data required from response json body
            const token = await apiResponseJson.token
            return token
    }

    async createOrder(orderPayload)
    {
        const response = {}
        const createOrderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: orderPayload,
                    headers: 
                    {
                        'Authorization': await this.getToken(),
                        'Content-Type': "application/json"
                    }
                }
            )
        
            response.token = await this.getToken()
            const createOrderResponseJson = await createOrderResponse.json()
        
            //Getting order ID for order placed after making API call
            const orderID = await createOrderResponseJson.orders[0]
            response.orderID = orderID
            return response
            // console.log(orderID)
    }
}