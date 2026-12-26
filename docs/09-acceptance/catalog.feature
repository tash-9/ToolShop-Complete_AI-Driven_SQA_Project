Feature: Product catalog
  # FR-CAT-01 FR-CAT-02 FR-CAT-03 FR-CAT-06 FR-CAT-08 FR-CAT-12

  @FR-CAT-01 @p1
  Scenario: Home lists products
    Given I open the home page
    Then I see product names and prices

  @FR-CAT-02 @p1
  Scenario: Catalog paginates
    When I request GET /products
    Then per_page is 9
    And I can open the next page

  @FR-CAT-03 @p1
  Scenario: Search finds pliers
    When I search for "pliers"
    Then I see "Combination Pliers"

  @FR-CAT-03 @p1
  Scenario: Nonsense search has no seed match
    When I search for "zzzxxyyqq"
    Then Combination Pliers is not shown

  @FR-CAT-06 @p1
  Scenario: Sort by price low to high
    When I sort by Price (Low - High)
    Then visible prices are non-decreasing

  @FR-CAT-08 @p1
  Scenario: Filter by Pliers
    When I filter by category Pliers
    Then the results are pliers products

  @FR-CAT-12 @p1
  Scenario: Out of stock label
    Given Long Nose Pliers is out of stock in the API
    Then the catalog shows Out of stock for that product
