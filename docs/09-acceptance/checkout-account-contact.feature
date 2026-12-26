Feature: Checkout, account, contact, admin
  # FR-CHK-01 FR-CHK-02 FR-CHK-03 FR-CHK-06 FR-CHK-10 FR-ACC-01 FR-ACC-05 FR-CON-01 FR-CON-04 FR-ADM-01

  @FR-CHK-01 @p1
  Scenario: Guest checkout
    Given a cart with one in-stock product
    When I place a guest invoice with cash-on-delivery
    Then I receive an invoice number

  @FR-CHK-02 @p1
  Scenario: Auth checkout needs a token
    When I POST /invoices without a token
    Then the status is 401

  @FR-CHK-03 @p1
  Scenario: Guest checkout missing fields
    When I POST /invoices/guest with an empty body
    Then the status is 422

  @FR-CHK-06 @p1
  Scenario: Invalid card rejected
    When I check payment with an invalid credit card
    Then the status is 422

  @FR-CHK-10 @p1
  Scenario: Customer lists invoices
    Given I am logged in as a customer
    When I GET /invoices
    Then the status is 200

  @FR-ACC-01 @p1
  Scenario: Read own profile
    Given I am logged in
    When I GET /users/me
    Then the email matches the login email

  @FR-ACC-05 @p1
  Scenario: Customer cannot list users
    Given I am logged in as a customer
    When I GET /users
    Then the status is 403

  @FR-CON-01 @p1
  Scenario: Contact form is available
    When I open Contact
    Then I see subject and message fields

  @FR-CON-04 @p1
  Scenario: Valid contact message
    When I send a valid contact message
    Then the status is NEW

  @FR-ADM-01 @p1
  Scenario: Admin lists users
    Given I am logged in as admin
    When I GET /users
    Then the status is 200
