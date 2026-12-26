Feature: Registration and login
  # FR-AUTH-01 FR-AUTH-02 FR-AUTH-03 FR-AUTH-04 FR-AUTH-06 FR-AUTH-07 FR-AUTH-08 FR-AUTH-10 FR-AUTH-11

  @FR-AUTH-01 @p1
  Scenario: Guest opens login
    Given I am a guest
    When I open Sign in
    Then I see the login form with email and password

  @FR-AUTH-02 @p1
  Scenario: Registered user logs in
    Given a registered user
    When I log in with that email and password
    Then I leave the login page

  @FR-AUTH-03 @p1
  Scenario: Invalid login is rejected
    Given I am on the login page
    When I log in with an unknown email and a password
    Then I see "Invalid email or password"

  @FR-AUTH-04 @p1
  Scenario: Empty login is rejected
    Given I am on the login page
    When I submit empty email and password
    Then I stay on the login page

  @FR-AUTH-06 @p1
  Scenario: Valid registration
    Given unique valid registration data for an adult
    When I register through the API
    Then the response status is 201
    And I can log in with the new account

  @FR-AUTH-07 @p1
  Scenario: Short password is rejected
    Given registration data with password "short"
    When I register through the API
    Then the response status is 422
    And the password error says it must be at least 8 characters

  @FR-AUTH-08 @p1
  Scenario: Under-18 registration is rejected
    Given registration data with date of birth in 2015
    When I register through the API
    Then I see "Customer must be 18 years old."

  @FR-AUTH-10 @p2
  Scenario: Unknown email cannot reset password
    When I request a password reset for an unknown email
    Then the API returns "The selected email is invalid."

  @FR-AUTH-11 @p1
  Scenario: Logout ends the session
    Given I am logged in
    When I call logout
    Then GET /users/me returns 401
