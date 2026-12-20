Feature: Counter component

  Scenario: Increment the counter
    Given the counter component is open
    When I increment the counter
    Then the counter displays 1
