@register
Feature: User Registration
  As a new user
  I want to register an account
  So that I can shop on the website

  Background:
    Given I am on the home page
    And I verify the home page is displayed

  @smoke @register-new-user
  Scenario: Register a new user with valid details
    When I click on Signup Login link
    Then I should see the login page
    When I enter a new user name and email
    And I click signup button
    Then I should see the account information form
    When I fill in the account details:
      | title    | Mr                |
      | password | Test@12345        |
      | day      | 15                |
      | month    | June              |
      | year     | 1990              |
    And I select newsletter subscription
    And I select special offers option
    And I fill in the address details:
      | firstName    | John           |
      | lastName     | Automation     |
      | company      | Test Corp      |
      | address      | 123 Test Lane  |
      | country      | United States  |
      | state        | California     |
      | city         | Los Angeles    |
      | zipcode      | 90001          |
      | mobileNumber | 5551234567     |
    And I click create account button
    Then I should see account created message
    When I click continue button
    Then I should be logged in as the new user
    When I click delete account link
    Then I should see account deleted message

  @register-existing-email
  Scenario: Register with existing email shows error
    When I click on Signup Login link
    Then I should see the login page
    When I enter name "Test User" and existing email "existing@test.com"
    And I click signup button
    Then I should see email already exists error

  @register-from-json
  Scenario: Register user with data from JSON file
    When I click on Signup Login link
    Then I should see the login page
    When I enter a new user name and email
    And I click signup button
    Then I should see the account information form
    When I fill registration form from test data
    And I click create account button
    Then I should see account created message
    When I click continue button
    Then I should be logged in as the new user
    When I click delete account link
    Then I should see account deleted message

  @register-multiple
  Scenario Outline: Register multiple users using scenario outline
    When I click on Signup Login link
    Then I should see the login page
    When I enter name "<name>" and generate unique email
    And I click signup button
    Then I should see the account information form
    When I fill in basic registration with password "<password>"
    And I fill in address with "<firstName>" "<lastName>" in "<country>"
    And I click create account button
    Then I should see account created message
    When I click continue button
    Then I should be logged in as "<name>"
    When I click delete account link
    Then I should see account deleted message

    Examples:
      | name       | password    | firstName | lastName | country       |
      | Alice Test | Alice@123   | Alice     | Smith    | United States |
      | Bob Test   | Bob@456     | Bob       | Johnson  | Canada        |
      | Carol Test | Carol@789   | Carol     | Williams | India         |
