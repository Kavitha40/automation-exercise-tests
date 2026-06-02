@contact
Feature: Contact Us
  As a user
  I want to contact the support team
  So that I can get help with my queries

  Background:
    Given I am on the home page

  @smoke @contact-form
  Scenario: Submit contact form successfully
    When I click on Contact Us link
    Then I should see the contact us page
    When I fill in the contact form:
      | name    | Test User           |
      | email   | test@example.com    |
      | subject | Test Inquiry        |
      | message | This is a test message for automation testing. |
    And I submit the contact form
    Then I should see success message "Success! Your details have been submitted successfully."
    When I click Home button
    Then I should be on the home page

  @contact-json
  Scenario: Submit contact form with data from JSON
    When I click on Contact Us link
    Then I should see the contact us page
    When I fill contact form using test data
    And I submit the contact form
    Then I should see success message "Success! Your details have been submitted successfully."

  @contact-outline
  Scenario Outline: Submit contact form with different subjects
    When I click on Contact Us link
    Then I should see the contact us page
    When I fill in the contact form:
      | name    | <name>    |
      | email   | <email>   |
      | subject | <subject> |
      | message | <message> |
    And I submit the contact form
    Then I should see success message "Success! Your details have been submitted successfully."

    Examples:
      | name         | email              | subject           | message                      |
      | Order Query  | order@test.com     | Order Status      | What is my order status?     |
      | Return Help  | return@test.com    | Return Request    | I want to return my product  |
      | General Info | general@test.com   | General Inquiry   | Need more information        |
