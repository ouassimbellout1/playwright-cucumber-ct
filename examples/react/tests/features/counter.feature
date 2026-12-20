Feature: React counter
  Scenario: Increment the counter
    Given the React counter is open
    When I increment the counter
    Then the counter displays 1
