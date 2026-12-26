Feature: Product details and cart
  # FR-PROD-01 FR-PROD-02 FR-PROD-05 FR-CART-01 FR-CART-03 FR-CART-04 FR-CART-05

  @FR-PROD-01 @p1
  Scenario: Open product details
    When I open Combination Pliers
    Then the detail page shows Combination Pliers and $14.15

  @FR-PROD-02 @p1
  Scenario: Detail shows brand and description
    When I open Combination Pliers
    Then I see ForgeFlex Tools and the product description

  @FR-PROD-05 @p1
  Scenario: Quantity starts at 1
    When I open a product
    Then quantity is 1

  @FR-CART-01 @p1
  Scenario: Add to cart
    When I add Combination Pliers to the cart
    Then the cart contains Combination Pliers

  @FR-CART-03 @p1
  Scenario: Quantity 0 rejected
    When I add a product with quantity 0
    Then the API says the quantity must be at least 1

  @FR-CART-04 @p1
  Scenario: Quantity 100 rejected
    When I add a product with quantity 100
    Then the API says the quantity must not be greater than 99

  @FR-CART-05 @p1
  Scenario: Unknown product rejected
    When I add product id "nope" to a cart
    Then the API says the selected product id is invalid
