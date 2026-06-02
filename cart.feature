@cart
Feature: Shopping Cart
  As a user
  I want to add products to cart
  So that I can purchase them

  Background:
    Given I am on the home page

  @smoke @add-to-cart
  Scenario: Add product to cart
    When I click on Products link
    Then I should see the products page
    When I add first product to cart
    And I click continue shopping
    Then the cart should have 1 item

  @add-multiple-products
  Scenario: Add multiple products to cart
    When I click on Products link
    Then I should see the products page
    When I add first product to cart
    And I click continue shopping
    When I add second product to cart
    And I click view cart
    Then I should see 2 products in cart

  @remove-from-cart
  Scenario: Remove product from cart
    When I click on Products link
    And I add first product to cart
    And I click view cart
    Then I should see 1 products in cart
    When I remove first product from cart
    Then the cart should be empty

  @verify-quantity
  Scenario: Verify product quantity in cart
    When I click on Products link
    When I click view product for first item
    And I set product quantity to 4
    And I add product to cart
    And I click view cart
    Then the product quantity should be 4

  @checkout-not-logged-in
  Scenario: Checkout without login prompts registration
    When I click on Products link
    And I add first product to cart
    And I click view cart
    When I click proceed to checkout
    Then I should see register login option
