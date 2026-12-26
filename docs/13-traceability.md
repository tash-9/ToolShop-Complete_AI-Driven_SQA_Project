# Requirements traceability matrix (B10)

Status is filled after the execution runs in `docs/11-execution-report.md`.

| SRS ID | Priority | Acceptance | Test cases | Automated tests | Status |
| --- | --- | --- | --- | --- | --- |
| FR-AUTH-01 | P1 | auth.feature | TC-AUTH-001 | UI login page fields | Pass |
| FR-AUTH-02 | P1 | auth.feature | TC-AUTH-002 | UI valid login; API login | Pass |
| FR-AUTH-03 | P1 | auth.feature | TC-AUTH-003, TC-AUTH-004 | UI invalid login; API 401 | Pass |
| FR-AUTH-04 | P1 | auth.feature | TC-AUTH-005, TC-AUTH-006 | UI empty login; API empty login | Pass |
| FR-AUTH-05 | P1 | auth.feature | TC-AUTH-007 | UI register link | Pass |
| FR-AUTH-06 | P1 | auth.feature | TC-AUTH-008 | API register then login | Pass |
| FR-AUTH-07 | P1 | auth.feature | TC-AUTH-009–012 | API password rules | Pass |
| FR-AUTH-08 | P1 | auth.feature | TC-AUTH-013, TC-AUTH-014 | API under 18 | Pass |
| FR-AUTH-11 | P1 | auth.feature | TC-AUTH-016 | API logout; UI logout | Pass |
| FR-CAT-01 | P1 | catalog.feature | TC-CAT-001, TC-CAT-002 | UI home; API products | Pass |
| FR-CAT-02 | P1 | catalog.feature | TC-CAT-003, TC-CAT-004 | API per_page; UI next | Pass |
| FR-CAT-03 | P1 | catalog.feature | TC-CAT-005–007 | UI/API search | Pass |
| FR-CAT-06 | P1 | catalog.feature | TC-CAT-010, TC-CAT-011 | UI/API price sort | Pass |
| FR-CAT-08 | P1 | catalog.feature | TC-CAT-012 | UI Pliers filter | Pass |
| FR-CAT-12 | P1 | catalog.feature | TC-CAT-015, TC-CAT-016 | UI/API out of stock | Pass |
| FR-PROD-01 | P1 | product-cart.feature | TC-PROD-001 | UI open product | Pass |
| FR-PROD-02 | P1 | product-cart.feature | TC-PROD-002 | UI brand description | Pass |
| FR-PROD-05 | P1 | product-cart.feature | TC-PROD-005 | UI quantity | Pass |
| FR-CART-01 | P1 | product-cart.feature | TC-CART-001 | UI add to cart | Pass |
| FR-CART-02 | P1 | product-cart.feature | TC-CART-002 | API create cart | Pass |
| FR-CART-03 | P1 | product-cart.feature | TC-CART-003, TC-CART-004 | API qty 0/1 | Pass |
| FR-CART-04 | P1 | product-cart.feature | TC-CART-005, TC-CART-006 | API qty 99/100 | Pass |
| FR-CART-05 | P1 | product-cart.feature | TC-CART-007 | API bad product | Pass |
| FR-CART-06 | P1 | product-cart.feature | TC-CART-008 | API update qty | Pass |
| FR-CART-07 | P1 | product-cart.feature | TC-CART-009 | API delete line | Pass |
| FR-CHK-01 | P1 | checkout.feature | TC-CHK-001, TC-CHK-010 | API guest invoice; UI E2E | Pass |
| FR-CHK-02 | P1 | checkout.feature | TC-CHK-002 | API invoices 401 | Pass |
| FR-CHK-03 | P1 | checkout.feature | TC-CHK-003 | API guest empty 422 | Pass |
| FR-CHK-04 | P1 | checkout.feature | TC-CHK-011 | Spec enum + payment tests | Pass |
| FR-CHK-05 | P1 | checkout.feature | TC-CHK-004 | API cash check | Pass |
| FR-CHK-06 | P1 | checkout.feature | TC-CHK-005 | API invalid card | Pass |
| FR-CHK-09 | P1 | checkout.feature | TC-CHK-008 | API invoice total | Pass |
| FR-CHK-10 | P1 | checkout.feature | TC-CHK-009, TC-ISO-001 | API invoices + isolation | Pass |
| FR-ACC-01 | P1 | checkout.feature | TC-ACC-001 | API me | Pass |
| FR-ACC-02 | P1 | checkout.feature | TC-ACC-002, TC-ACC-003 | API me 401 | Pass |
| FR-ACC-05 | P1 | checkout.feature | TC-ACC-005 | API customer 403 | Pass |
| FR-ACC-06 | P1 | checkout.feature | TC-ACC-006 | API reports 403 | Pass |
| FR-ACC-07 | P1 | checkout.feature | TC-ACC-007 | API favorites 401 | Pass |
| FR-CON-01 | P1 | checkout.feature | TC-CON-001 | UI contact | Pass |
| FR-CON-02 | P1 | checkout.feature | TC-CON-002 | API empty contact | Pass |
| FR-CON-04 | P1 | checkout.feature | TC-CON-004, TC-CON-006 | API/UI contact | Pass |
| FR-ADM-01 | P1 | checkout.feature | TC-ADM-001 | API admin users | Pass |
| FR-ADM-03 | P1 | — | TC-ADM-004, TC-ADM-005 | API delete auth; unauth create | Pass |
| API-01 | P1 | — | TC-AUTH-018 | API login token | Pass |
| API-02 | P1 | — | TC-AUTH-019 | API failed login | Pass |
| API-03 | P1 | — | TC-CAT-002 | API products | Pass |
| API-04 | P1 | — | TC-PROD-007 | API product | Pass |
| API-05 | P1 | — | TC-CART-002 | API cart | Pass |
| API-06 | P1 | — | TC-CART-003–006 | API qty bounds | Pass |
| API-07 | P1 | — | TC-ACC-002 | API protected 401 | Pass |
| API-08 | P1 | — | TC-AUTH-012 | API register validation | Pass |
| API-10 | P1 | — | TC-CHK-005 | API card check | Pass |
| NFR-07 | P1 | — | TC-A11Y-001 | axe login | Pass |
| NFR-08 | P1 | — | TC-A11Y-002 | axe home | Pass |
| NFR-09 | P1 | — | TC-NFR-002 | P1 on 3 browsers | Pass |

P1 coverage target: 100%. P2/P3 cases are in `docs/10-test-cases.csv`.
