Feature: Vue counter
  Scenario: Increment the counter
    Given the Vue counter is open
    When I increment the counter
    Then the counter displays 1
