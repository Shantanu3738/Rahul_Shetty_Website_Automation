Feature: Complete  End to End ECommerce Site Testing

    @Complete_site_testing
    Scenario Outline: Place Order and Checkout
        Given we login to site using "<Username>" and "<Password>"
        When we add product "<Product Name>" to cart
        Then we checkout the product after entering "<Country>"
        When we confirm the order is placed
        Then we check if order is present in Order Page

        Examples:
            | Username                 | Password       | Product Name | Country |
            | shantanudey009@gmail.com | Bublaidey@1007 | ZARA COAT 3  | India   |