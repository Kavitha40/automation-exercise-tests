@login
Feature: User Login
  As a registered user
  I want to login to my account
  So that I can access my account features

  Background:
    Given I am on the home page
    And I verify the home page is displayed

  @smoke @valid-login
  Scenario: Login with valid credentials
    Given a registered user exists
    When I click on Signup Login link
    Then I should see the login page
    When I login with valid credentials
    Then I should be logged in successfully
    When I click logout link
    Then I should be on the login page

  @invalid-login
  Scenario: Login with invalid credentials shows error
    When I click on Signup Login link
    Then I should see the login page
    When I login with email "invalid@test.com" and password "wrongpass"
    Then I should see incorrect credentials error

  @login-json
  Scenario: Login using credentials from JSON file
    Given a registered user exists
    When I click on Signup Login link
    Then I should see the login page
    When I login using credentials from test data
    Then I should be logged in successfully

  @logout
  Scenario: Logout user successfully
    Given a registered user exists
    When I click on Signup Login link
    And I login with valid credentials
    Then I should be logged in successfully
    When I click logout link
    Then I should be on the login page
    And I should not be logged in
