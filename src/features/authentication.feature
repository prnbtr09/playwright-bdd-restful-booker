Feature: Authentication
  As a booking system administrator
  I want to authenticate with the API
  So that I can perform authorized operations

  @auth @smoke
  Scenario: Successful authentication with valid credentials
    Given I have valid authentication credentials
    When I authenticate with the API
    Then I should receive an authentication token
    And the response should be successful
