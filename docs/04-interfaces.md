# Interfaces and integration points (A6)

Each IF cites SRS IDs. Error text is from live calls on 2026-12-27 unless marked [verify].

| ID | Interface | Request | Response | Auth | Error cases | Contract tests | SRS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IF-01 | Login | POST /users/login `{email,password}` | 200 token, type, expires_in 300 | Public | 401 Unauthorized / Invalid login request | API-01, API-02 | FR-AUTH-02, FR-AUTH-03, API-01 |
| IF-02 | Register | POST /users/register UserRequest | 201 user without password | Public | 422 required/password/dob | API-08 | FR-AUTH-06, FR-AUTH-07, FR-AUTH-08 |
| IF-03 | Current user | GET /users/me | 200 profile | Bearer | 401 | API-07 | FR-ACC-01, FR-ACC-02 |
| IF-04 | Refresh | GET /users/refresh | 200 new token | Bearer | 401 | API-12 | FR-ACC-03 |
| IF-05 | Logout | GET /users/logout | 200 Successfully logged out | Bearer | 401 | API logout | FR-AUTH-11 |
| IF-06 | Forgot password | POST /users/forgot-password `{email}` | 200 [verify body] | Public | 422 selected email invalid; empty 404 | API forgot | FR-AUTH-10 |
| IF-07 | Product list | GET /products?page&sort&by_category&by_brand&between | 200 page | Public | page 9999 empty data | API-03 | FR-CAT-01, FR-CAT-02 |
| IF-08 | Product search | GET /products/search?q= | 200 page | Public | empty q → total 0 | API search | FR-CAT-03 |
| IF-09 | Product detail | GET /products/{id} | 200 product | Public | 404 Requested item not found | API-04 | FR-PROD-01, FR-PROD-06 |
| IF-10 | Related / specs | GET /products/{id}/related and /specs | 200 arrays | Public | unknown id [verify] | API related | FR-PROD-03, FR-PROD-04 |
| IF-11 | Categories tree | GET /categories/tree | 200 tree | Public | — | API categories | FR-CAT-08, FR-CAT-13 |
| IF-12 | Brands | GET /brands | 200 array | Public | — | API brands | FR-CAT-09 |
| IF-13 | Create cart | POST /carts | 201 `{id}` | Public | — | API-05 | FR-CART-02 |
| IF-14 | Add cart item | POST /carts/{id} `{product_id,quantity}` | 200 item added or updated | Public | 422 qty &lt;1, qty &gt;99, bad product | API-06 | FR-CART-03–05 |
| IF-15 | Update / delete cart line | PUT quantity; DELETE line; DELETE cart | 200 / 204 | Public | 404 unknown cart [verify] | API cart | FR-CART-06–08 |
| IF-16 | Payment check | POST /payment/check | 200 Payment was successful | Public | 422 invalid card | API-10 | FR-CHK-05, FR-CHK-06 |
| IF-17 | Postcode | GET /postcode-lookup?country&postcode&house_number | 200 address | Public | 422 missing country/postcode | API-09 | FR-CHK-07, FR-CHK-08 |
| IF-18 | Guest invoice | POST /invoices/guest | 201 invoice_number, total | Public | 422 missing billing/guest/cart/payment | API guest invoice | FR-CHK-01, FR-CHK-03, FR-CHK-09 |
| IF-19 | Customer invoices | GET /invoices ; POST /invoices | 200 page / invoice | Bearer | 401 | API invoices | FR-CHK-02, FR-CHK-10 |
| IF-20 | Contact | POST /messages | 200 status NEW | Public | 422 subject/message/email | API contact | FR-CON-02–04 |
| IF-21 | Favourites | GET/POST /favorites | 200 | Bearer | 401 | API favourites | FR-ACC-07, FR-PROD-07 |
| IF-22 | Admin users | GET /users | 200 page | Admin bearer | 401 none; 403 customer | API users | FR-ADM-01, FR-ACC-05 |
| IF-23 | Reports | GET /reports/top10-purchased-products | 200 array | Admin bearer | 403 customer | API reports | FR-ADM-02, FR-ACC-06 |
| IF-24 | UI login form | Browser /auth/login | Redirect / error | Session/token in browser | Invalid email or password | UI login | FR-AUTH-01–03 |
| IF-25 | UI catalog | Browser / | Product cards | Public | empty search | UI search | FR-CAT-01, FR-CAT-03 |

HTTP QUERY variants exist for search/list endpoints and are the same contract with a JSON body.
