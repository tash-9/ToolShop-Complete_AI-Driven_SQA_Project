# Toolshop architecture (A4)

Sources: `docs/evidence/openapi.json`, live probes 2026-12-27, SRS v1.2.

## Context

```mermaid
flowchart LR
  Guest[Guest]
  Customer[Customer]
  Admin[Admin]
  UI[Toolshop Angular UI]
  API[Toolshop REST API]
  DB[(MariaDB)]
  Postcode[Postcode lookup]
  Guest --> UI
  Customer --> UI
  Admin --> UI
  UI --> API
  API --> DB
  API --> Postcode
```

## Auth flow

1. `POST /users/register` creates a user (201).
2. `POST /users/login` with email + password returns `access_token`, `token_type` bearer, `expires_in` 300.
3. Client sends `Authorization: Bearer <token>`.
4. `GET /users/refresh` issues a new token.
5. `GET /users/logout` invalidates the token.
6. Missing/bad token on protected routes → 401. Customer on admin routes → 403.

## Test seams

- Public catalog GETs need no login.
- Carts can be created and filled without login.
- Guest invoices can be created without login.
- UI uses `data-test` attributes.
- OpenAPI file can be stored in-repo.

## Testability risks

1. Shared database: other testers add `qa-*` brands and categories.
2. Tokens expire in 300 seconds during long UI runs.
3. OpenAPI omits security on some write endpoints that still succeed without a token.
4. UI messages differ from API error bodies (login).
5. Postcode lookup returns synthetic addresses (Idaerd / Limburg for NL 1234AA).
6. Brief OpenAPI URL 404s; tools that hard-code it will fail.

## Endpoints

| Method | Path | Auth observed/spec | SRS IDs |
| --- | --- | --- | --- |
| GET | /brands | Public | FR-CAT-09 |
| POST | /brands | Spec: none; live 201 without token | FR-ADM-03 |
| GET | /brands/{brandId} | Public | FR-CAT-09 |
| PUT | /brands/{brandId} | Spec: none [verify] | FR-ADM-03 |
| PATCH | /brands/{brandId} | Spec: none [verify] | FR-ADM-03 |
| DELETE | /brands/{brandId} | Bearer | FR-ADM-03 |
| GET | /brands/search | Public | FR-CAT-09 |
| QUERY | /brands/search | Public | FR-CAT-09 |
| POST | /carts | Public | FR-CART-02, API-05 |
| POST | /carts/{id} | Public | FR-CART-01, API-06 |
| GET | /carts/{cartId} | Public | FR-CART-02 |
| DELETE | /carts/{cartId} | Public | FR-CART-08 |
| PUT | /carts/{cartId}/product/quantity | Public | FR-CART-06 |
| DELETE | /carts/{cartId}/product/{productId} | Public | FR-CART-07 |
| GET | /categories/tree | Public | FR-CAT-08, FR-CAT-13 |
| QUERY | /categories/tree | Public | FR-CAT-08 |
| GET | /categories | Public | FR-CAT-08 |
| POST | /categories | Spec: none; live 201 without token | FR-ADM-03 |
| GET | /categories/tree/{categoryId} | Public | FR-CAT-08 |
| GET | /categories/search | Public | FR-CAT-08 |
| QUERY | /categories/search | Public | FR-CAT-08 |
| PUT | /categories/{categoryId} | Spec: none [verify] | FR-ADM-03 |
| PATCH | /categories/{categoryId} | Spec: none [verify] | FR-ADM-03 |
| DELETE | /categories/{categoryId} | Bearer | FR-ADM-03 |
| GET | /messages | Bearer | FR-CON-06 |
| POST | /messages | Public | FR-CON-04 |
| POST | /messages/{messageId}/attach-file | Public | FR-CON-01 |
| GET | /messages/{messageId} | Bearer | FR-CON-06 |
| POST | /messages/{messageId}/reply | Bearer | FR-CON-06 |
| PUT | /messages/{messageId}/status | Bearer | FR-CON-06 |
| GET | /favorites | Bearer | FR-ACC-07 |
| POST | /favorites | Bearer | FR-PROD-07 |
| GET | /favorites/{favoriteId} | Bearer | FR-PROD-07 |
| DELETE | /favorites/{favoriteId} | Bearer | FR-PROD-07 |
| GET | /images | Public | FR-PROD-02 |
| GET | /invoices | Bearer | FR-CHK-10 |
| POST | /invoices | Bearer | FR-CHK-02 |
| POST | /invoices/guest | Public | FR-CHK-01 |
| GET | /invoices/{invoiceId} | Bearer | FR-CHK-10 |
| PUT | /invoices/{invoiceId} | Bearer | FR-CHK-10 |
| PATCH | /invoices/{invoiceId} | Bearer | FR-CHK-10 |
| GET | /invoices/{invoice_number}/download-pdf | Bearer | FR-CHK-10 |
| GET | /invoices/{invoice_number}/download-pdf-status | Bearer | FR-CHK-10 |
| PUT | /invoices/{invoiceId}/status | Bearer | FR-ADM-02 |
| GET | /invoices/search | Bearer | FR-CHK-10 |
| QUERY | /invoices/search | Bearer | FR-CHK-10 |
| POST | /payment/check | Public | FR-CHK-05, API-10 |
| GET | /postcode-lookup | Public | FR-CHK-07, API-09 |
| GET | /products | Public | FR-CAT-01, API-03 |
| QUERY | /products | Public | API-03 |
| POST | /products | Spec: none [verify] | FR-ADM-03 |
| GET | /products/{productId} | Public | FR-PROD-01, API-04 |
| PUT | /products/{productId} | Spec: none [verify] | FR-ADM-03 |
| PATCH | /products/{productId} | Spec: none [verify] | FR-ADM-03 |
| DELETE | /products/{productId} | Bearer | FR-ADM-03 |
| GET | /products/{productId}/related | Public | FR-PROD-04 |
| GET | /products/search | Public | FR-CAT-03 |
| QUERY | /products/search | Public | FR-CAT-03 |
| GET | /products/{productId}/specs | Public | FR-PROD-03 |
| POST | /products/{productId}/specs | Bearer | FR-ADM-03 |
| GET | /products/{productId}/specs/{specId} | Public | FR-PROD-03 |
| PUT | /products/{productId}/specs/{specId} | Bearer | FR-ADM-03 |
| DELETE | /products/{productId}/specs/{specId} | Bearer | FR-ADM-03 |
| GET | /product-specs/names | Public | FR-PROD-03 |
| GET | /reports/total-sales-per-country | Bearer admin | FR-ADM-02 |
| GET | /reports/top10-purchased-products | Bearer admin | FR-ADM-02 |
| GET | /reports/top10-best-selling-categories | Bearer admin | FR-ADM-02 |
| GET | /reports/total-sales-of-years | Bearer admin | FR-ADM-02 |
| GET | /reports/average-sales-per-month | Bearer admin | FR-ADM-02 |
| GET | /reports/average-sales-per-week | Bearer admin | FR-ADM-02 |
| GET | /reports/customers-by-country | Bearer admin | FR-ADM-02 |
| GET | /sales-stream | Public | FR-CAT-01 |
| POST | /totp/setup | Bearer | FR-AUTH-02 |
| POST | /totp/verify | Bearer | FR-AUTH-02 |
| GET | /users | Bearer admin | FR-ADM-01, FR-ACC-05 |
| POST | /users/register | Public | FR-AUTH-06, API-08 |
| POST | /users/login | Public | FR-AUTH-02, API-01 |
| POST | /users/forgot-password | Public | FR-AUTH-10 |
| POST | /users/change-password | Bearer | FR-ACC-04 |
| GET | /users/me | Bearer | FR-ACC-01, API-07 |
| GET | /users/logout | Bearer | FR-AUTH-11 |
| GET | /users/refresh | Bearer | FR-ACC-03, API-12 |
| GET | /users/{userId} | Bearer | FR-ACC-01 |
| PUT | /users/{userId} | Bearer | FR-ACC-01 |
| PATCH | /users/{userId} | Bearer | FR-ACC-01 |
| DELETE | /users/{userId} | Bearer | FR-ADM-01 |
| GET | /users/search | Bearer admin | FR-ADM-01 |
| QUERY | /users/search | Bearer admin | FR-ADM-01 |
