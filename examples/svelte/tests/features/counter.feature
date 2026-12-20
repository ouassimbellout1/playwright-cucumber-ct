Feature: Svelte counter
  Scenario: Increment the counter
    Given the Svelte counter is open
    When I increment the counter
    Then the counter displays 1
