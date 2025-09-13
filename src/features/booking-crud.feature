Feature: Booking Management - CRUD Operations
  As a hotel booking system user
  I want to manage bookings through the API
  So that I can create, read, update, and delete booking records

  Background:
    Given the booking API is available
    And I have valid authentication credentials

  @create @smoke
  Scenario: Create a new booking successfully
    Given I have valid booking details
    When I create a new booking
    Then the booking should be created successfully
    And the response should contain the booking details
    And the booking ID should be returned


  @read @smoke
  Scenario: Retrieve a specific booking by ID
    Given a booking exists in the system
    When I request the booking by ID
    Then I should receive the booking details
    And the response should be successful



  @update @smoke
  Scenario: Update an existing booking completely
    Given I am authenticated
    And a booking exists in the system
    When I update the booking with new details
    Then the booking should be updated successfully
    And the response should contain the updated booking details

  @update @smoke
  Scenario: Partially update an existing booking
    Given I am authenticated
    And a booking exists in the system
    When I partially update the booking
    Then the booking should be updated successfully
    And only the specified fields should be changed


  @delete @smoke
  Scenario: Delete an existing booking
    Given I am authenticated
    And a booking exists in the system
    When I delete the booking
    Then the booking should be deleted successfully
  

  @delete @negative
  Scenario: Delete booking without authentication
    Given I am not authenticated
    And a booking exists in the system
    When I attempt to delete the booking
    Then the deletion should fail
    And I should receive an unauthorized error

