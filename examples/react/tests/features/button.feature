Feature: Button component
  Scenario: Clicking the button increments the count
    Given the button is mounted
    When I click the button
    Then the count is 5

  Scenario: Each test starts with a clean component root
    Given the component root is empty
    When the button is mounted
    Then the count is 4

  Scenario: Render raw HTML
    Given I mount markup as HTML
    Then the HTML button is rendered
