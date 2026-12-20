Feature: Angular counter
  Scenario: Increment the counter
    Given the Angular counter is open
    When I increment the counter
    Then the counter displays 1
