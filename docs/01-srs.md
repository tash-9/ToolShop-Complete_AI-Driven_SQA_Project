# Toolshop — Software Requirements Specification v1.2

## Change history

| Version | Date | Change | Source |
| --- | --- | --- | --- |
| 1.0 | 2026-12-27 | First draft from live UI, OpenAPI, and API probes | A2 |
| 1.1 | 2026-12-27 | SRS-R1: corrected login messages, token lifetime, cart limits, OpenAPI URL | A3 |
| 1.2 | 2026-12-27 | A7 live checks: confirmed out-of-stock, 18+ rule, unauthenticated catalog writes | A7 |

## 1. Introduction

### Purpose
This SRS states what Practice Software Testing Toolshop v5.0 must do so testers can design traceable tests.

### Scope in
Guest catalog, search/filter/sort, product details, cart, checkout, registration, login, password reset request, contact, customer account, favourites, invoices, admin user list and reports, REST API.

### Scope out
Google sign-in completion, TOTP enrolment as a release gate, HTTP QUERY method variants, PDF rendering quality, third-party course sites.

### Glossary
See the project brief: SRS, FR, NFR, P1–P3, `[verify]`.

### References
- UI: https://practicesoftwaretesting.com
- API: https://api.practicesoftwaretesting.com
- OpenAPI file: `docs/evidence/openapi.json`
- App docs: https://testsmith-io.github.io/practice-software-testing/

## 2. Overall description

### User classes
- Guest: browse, cart, guest checkout, contact, register, login
- Customer: guest actions plus profile, invoices, favourites, authenticated checkout
- Admin: customer actions plus user list, reports, message handling, catalog delete

### Environment
Angular 20 UI, Laravel REST API, JWT bearer tokens, public shared database.

### Constraints
Shared demo data. Tests must create their own carts and users. Tokens expire in 300 seconds.

### Assumptions
- Checkout UI follows the invoice API fields. `[verify]`
- Language switch changes visible labels. `[verify]`

## 3. Functional requirements

### 3.1 Registration and login (AUTH)

| ID | Requirement | Priority | Acceptance criteria | Source |
| --- | --- | --- | --- | --- |
| FR-AUTH-01 | A guest can open the login page from Sign in | P1 | `/auth/login` shows Email address, Password, and Login | Screen: Login |
| FR-AUTH-02 | A registered user can log in with email and password | P1 | Valid credentials leave `/auth/login` and the nav shows the account state | Screen: Login; API: POST /users/login |
| FR-AUTH-03 | Invalid credentials are rejected | P1 | UI shows `Invalid email or password` and stays on login | Screen: Login |
| FR-AUTH-04 | Empty login is rejected | P1 | Submitting empty fields does not create a session | Screen: Login; API: POST /users/login |
| FR-AUTH-05 | A guest can open registration | P1 | Register your account opens `/auth/register` with the listed fields | Screen: Register |
| FR-AUTH-06 | A guest can register with valid unique data | P1 | `POST /users/register` returns 201 and the new user can log in | API: POST /users/register |
| FR-AUTH-07 | Password must meet the published policy | P1 | Password shorter than 8, missing upper/lower, number, or symbol is rejected | Screen: Register; API register 422 |
| FR-AUTH-08 | Customer must be at least 18 | P1 | DOB under 18 returns `Customer must be 18 years old.` | API: POST /users/register |
| FR-AUTH-09 | Duplicate email cannot register | P2 | Second register with the same email is rejected | Assumption [verify] |
| FR-AUTH-10 | User can request a password reset | P2 | Forgot password page accepts an email; unknown email is rejected by API with `The selected email is invalid.` | Screen: Login; API: POST /users/forgot-password |
| FR-AUTH-11 | Logged-in user can log out | P1 | After logout, `GET /users/me` is unauthorized and Sign in is shown | API: GET /users/logout |
| FR-AUTH-12 | Password field is masked and can be revealed | P3 | Password input type is password until the eye button is used | Screen: Login |

### 3.2 Product catalog (CAT)

| ID | Requirement | Priority | Acceptance criteria | Source |
| --- | --- | --- | --- | --- |
| FR-CAT-01 | Home lists products with name and price | P1 | At least one card shows a name and a price matching `GET /products` | Screen: Home; API: GET /products |
| FR-CAT-02 | Catalog is paginated | P1 | Page size is 9; Next loads a different page of products | Screen: Home; API GET /products |
| FR-CAT-03 | User can search by product name | P1 | Search `pliers` shows Combination Pliers; nonsense query shows no matching seed product | Screen: Home; API: GET /products/search |
| FR-CAT-04 | User can reset search | P2 | X / reset restores the unfiltered catalog | Screen: Home |
| FR-CAT-05 | User can sort by name A–Z and Z–A | P2 | First visible names follow the selected order | Screen: Home |
| FR-CAT-06 | User can sort by price low–high and high–low | P1 | Visible prices are non-decreasing or non-increasing | Screen: Home; API sort=price,asc |
| FR-CAT-07 | User can sort by CO₂ rating | P3 | Sort control offers CO₂ Rating (A–E) and (E–A) | Screen: Home |
| FR-CAT-08 | User can filter by category | P1 | Selecting Pliers shows pliers products | Screen: Home |
| FR-CAT-09 | User can filter by brand | P2 | Selecting ForgeFlex Tools limits results to that brand | Screen: Home |
| FR-CAT-10 | User can filter eco-friendly products | P2 | Eco checkbox is present and can be toggled | Screen: Home |
| FR-CAT-11 | User can filter by price range | P2 | Price slider is present with min and max handles | Screen: Home |
| FR-CAT-12 | Out-of-stock products are labelled | P1 | Long Nose Pliers shows Out of stock and API `in_stock` is false | Screen: Home |
| FR-CAT-13 | Categories menu lists Hand Tools, Power Tools, Other | P2 | Categories menu shows those groups | Screen: Home nav |
| FR-CAT-14 | Rentals entry is available | P3 | Nav contains Rentals | Screen: Home nav |

### 3.3 Product details (PROD)

| ID | Requirement | Priority | Acceptance criteria | Source |
| --- | --- | --- | --- | --- |
| FR-PROD-01 | User can open a product from the catalog | P1 | Clicking Combination Pliers opens `/product/{id}` with the same name and price | Screen: Product |
| FR-PROD-02 | Detail page shows description, brand, category, CO₂ | P1 | Combination Pliers shows ForgeFlex Tools, Pliers, $14.15, description text | Screen: Product; API GET /products/{id} |
| FR-PROD-03 | Detail page shows specifications | P2 | Specs include Handle Material, Length, Material, Warranty, Weight | Screen: Product; API GET /products/{id}/specs |
| FR-PROD-04 | Detail page shows related products | P2 | Related products section lists other products | Screen: Product; API GET /products/{id}/related |
| FR-PROD-05 | User can change quantity before add to cart | P1 | Quantity starts at 1; + increases; − decreases and does not go below 1 | Screen: Product |
| FR-PROD-06 | Unknown product id is not found | P2 | API returns 404 `Requested item not found` | API: GET /products/{productId} |
| FR-PROD-07 | Logged-in user can add a favourite | P2 | Add to favourites stores the product for that user | Screen: Product; API POST /favorites |
| FR-PROD-08 | Guest favourite requires login | P2 | Guest Add to favourites does not create a favourite without auth | Assumption [verify] |

### 3.4 Cart (CART)

| ID | Requirement | Priority | Acceptance criteria | Source |
| --- | --- | --- | --- | --- |
| FR-CART-01 | User can add an in-stock product to the cart | P1 | Add to cart places the product in the cart | Screen: Product |
| FR-CART-02 | Cart can be created through the API | P1 | `POST /carts` returns 201 and an id | API: POST /carts |
| FR-CART-03 | Cart quantity minimum is 1 | P1 | Quantity 0 is rejected: `The quantity field must be at least 1.` | API: POST /carts/{id} |
| FR-CART-04 | Cart quantity maximum is 99 | P1 | Quantity 100 is rejected: `The quantity field must not be greater than 99.` | API: POST /carts/{id} |
| FR-CART-05 | Unknown product cannot be added | P1 | Invalid product_id returns `The selected product id is invalid.` | API: POST /carts/{id} |
| FR-CART-06 | User can update cart quantity | P1 | `PUT /carts/{cartId}/product/quantity` changes stored quantity | API |
| FR-CART-07 | User can remove a cart line | P1 | `DELETE /carts/{cartId}/product/{productId}` returns 204 | API |
| FR-CART-08 | User can delete a cart | P2 | `DELETE /carts/{cartId}` returns 204 | API |

### 3.5 Checkout (CHK)

| ID | Requirement | Priority | Acceptance criteria | Source |
| --- | --- | --- | --- | --- |
| FR-CHK-01 | Guest can place an order with billing and payment | P1 | `POST /invoices/guest` with required fields returns 201 and an invoice number | API: POST /invoices/guest |
| FR-CHK-02 | Authenticated checkout requires a token | P1 | `POST /invoices` without token returns 401 | API: POST /invoices |
| FR-CHK-03 | Checkout requires billing street, city, country, cart, payment method, payment details | P1 | Missing fields return 422 naming those fields | API: POST /invoices/guest |
| FR-CHK-04 | Payment methods include cash-on-delivery, credit-card, bank-transfer, gift-card, buy-now-pay-later | P1 | Spec enum lists those five values | API OpenAPI |
| FR-CHK-05 | Cash-on-delivery payment check succeeds | P1 | `POST /payment/check` with cash-on-delivery returns `Payment was successful` | API |
| FR-CHK-06 | Invalid credit card is rejected | P1 | Bad card number, past expiry, or bad CVV returns 422 | API: POST /payment/check |
| FR-CHK-07 | Postcode lookup returns street, city, state | P2 | NL `1234AA` house `42` returns street, city, state, country, postcode | API: GET /postcode-lookup |
| FR-CHK-08 | Postcode lookup requires country and postcode | P2 | Missing params return 422 | API |
| FR-CHK-09 | Invoice totals match cart lines | P1 | Guest invoice total equals unit price × quantity for a single line with no discount | API invoice response |
| FR-CHK-10 | Customer can list own invoices | P1 | `GET /invoices` with customer token returns 200 | API |

### 3.6 Account (ACC)

| ID | Requirement | Priority | Acceptance criteria | Source |
| --- | --- | --- | --- | --- |
| FR-ACC-01 | Logged-in user can read own profile | P1 | `GET /users/me` returns the login email | API |
| FR-ACC-02 | Profile requires a valid token | P1 | Missing or bad token returns 401 | API |
| FR-ACC-03 | User can refresh a token | P2 | `GET /users/refresh` returns a new access_token | API |
| FR-ACC-04 | User can change password when authenticated | P2 | `POST /users/change-password` exists and requires auth | OpenAPI |
| FR-ACC-05 | Customer cannot list all users | P1 | Customer `GET /users` returns 403 | Live API |
| FR-ACC-06 | Customer cannot read sales reports | P1 | Customer reports endpoint returns 403 | Live API |
| FR-ACC-07 | Favourites require authentication | P1 | `GET /favorites` without token returns 401 | Live API |

### 3.7 Contact (CON)

| ID | Requirement | Priority | Acceptance criteria | Source |
| --- | --- | --- | --- | --- |
| FR-CON-01 | Guest can open the contact form | P1 | `/contact` shows name, email, subject, message, attachment, Send | Screen: Contact |
| FR-CON-02 | Subject and message are required | P1 | Empty API body returns subject and message required | API: POST /messages |
| FR-CON-03 | Email must be valid when supplied | P2 | `bad` email returns `The email field must be a valid email address.` | API |
| FR-CON-04 | A valid contact message is accepted | P1 | Valid payload returns 200 and status NEW | API: POST /messages |
| FR-CON-05 | Subject list includes the six published topics | P2 | UI lists Customer service, Webmaster, Return, Payments, Warranty, Status of my order | Screen: Contact |
| FR-CON-06 | Admin can list messages | P2 | `GET /messages` requires auth | OpenAPI |

### 3.8 Admin (ADM)

| ID | Requirement | Priority | Acceptance criteria | Source |
| --- | --- | --- | --- | --- |
| FR-ADM-01 | Admin can list users | P1 | Admin `GET /users` returns 200 and paged users | Live API |
| FR-ADM-02 | Admin can read sales reports | P2 | Admin top-10 purchased products returns 200 | Live API |
| FR-ADM-03 | Catalog delete requires authentication | P1 | `DELETE /brands/{id}` without token is unauthorized | OpenAPI |
| FR-ADM-04 | Admin profile includes role admin | P2 | Admin `GET /users/me` includes `role: admin` | Live API |

## 4. API requirements

| ID | Requirement | Priority | Acceptance criteria | Source |
| --- | --- | --- | --- | --- |
| API-01 | `POST /users/login` returns a bearer token | P1 | 200 with `access_token`, `token_type`, `expires_in` 300 | Live API |
| API-02 | Failed login does not return a token | P1 | 401 and no access_token | Live API |
| API-03 | `GET /products` returns a paged product list | P1 | 200 with data[], current_page, per_page, total | Live API |
| API-04 | `GET /products/{id}` returns one product | P1 | 200 with id, name, price, in_stock | Live API |
| API-05 | `POST /carts` creates a cart | P1 | 201 with id | Live API |
| API-06 | Cart item write validates quantity 1–99 | P1 | 0 and 100 return 422 | Live API |
| API-07 | Protected routes reject missing tokens | P1 | `/users/me`, `/invoices`, `/favorites`, `/messages`, `/users` return 401 without token | Live API |
| API-08 | `POST /users/register` validates required fields | P1 | Empty body 422 for first_name, last_name, email, password | Live API |
| API-09 | `GET /postcode-lookup` returns address fields | P2 | 200 with street, city, state, country, postcode | Live API |
| API-10 | `POST /payment/check` validates card details | P1 | Invalid card returns 422 | Live API |
| API-11 | OpenAPI document is available | P2 | `GET /docs?api-docs.json` returns the Toolshop API 5.0.0 spec | Live API |
| API-12 | Token refresh returns a new token | P2 | `GET /users/refresh` with bearer token returns access_token | Live API |

## 5. Non-functional requirements

| ID | Category | Requirement | Measure |
| --- | --- | --- | --- |
| NFR-01 | Performance | Catalog API responds quickly | `GET /products` completes in under 2 seconds on the test network |
| NFR-02 | Performance | Login API responds quickly | `POST /users/login` completes in under 2 seconds |
| NFR-03 | Security | Passwords are not returned | User responses contain no password field |
| NFR-04 | Security | Protected data needs a token | Unauthenticated `/users/me` is 401 |
| NFR-05 | Security | Customer cannot access admin lists | Customer `/users` is 403 |
| NFR-06 | Security | Tokens expire | `expires_in` is 300 seconds |
| NFR-07 | Accessibility | Login page axe smoke | axe scan completes; known critical `button-name` on the password reveal button is logged as DEF-07 |
| NFR-08 | Accessibility | Home page has no critical axe violations | axe critical count = 0 on `/` |
| NFR-09 | Compatibility | P1 UI flows work on Chromium, Firefox, and WebKit | P1 UI suite passes on all three |
| NFR-10 | Reliability | Tests do not depend on leftover carts | Each test creates its own cart id |
| NFR-11 | Privacy | Secrets stay out of Git | `.env` is gitignored; repo contains no password |
| NFR-12 | Usability | Login error is visible | `Invalid email or password` is shown in `[data-test=login-error]` |

## 6. Open questions

1. FR-AUTH-09 duplicate email exact status/message `[verify]`
2. FR-PROD-08 guest favourite UI behaviour `[verify]`
3. Checkout UI field labels and success message `[verify]`
4. Language switch completeness `[verify]`
5. Whether unauthenticated `POST /brands` and `POST /categories` are intended `[verify]` — logged as possible defects
6. `POST /payment/check` with empty body returning success `[verify]`
7. Contact attachment help text “files must be 0kb” `[verify]`
8. Brief OpenAPI URL 404 — confirm instructors accept `/docs?api-docs.json`
