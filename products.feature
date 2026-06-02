@products
Feature: Products
  As a user
  I want to browse and search products
  So that I can find items to purchase

  Background:
    Given I am on the home page

  @smoke @view-products
  Scenario: View all products
    When I click on Products link
    Then I should see the products page
    And I should see list of products

  @search-products
  Scenario: Search for a product
    When I click on Products link
    Then I should see the products page
    When I search for product "Blue Top"
    Then I should see searched products header
    And I should see products related to "Blue Top"

  @product-details
  Scenario: View product details
    When I click on Products link
    Then I should see the products page
    When I click view product for first item
    Then I should see product detail page
    And I should see product name
    And I should see product price
    And I should see product category

  @search-multiple
  Scenario Outline: Search for different products
    When I click on Products link
    Then I should see the products page
    When I search for product "<searchTerm>"
    Then I should see searched products header

    Examples:
      | searchTerm   |
      | Dress        |
      | Top          |
      | Jeans        |
      | Tshirt       |
