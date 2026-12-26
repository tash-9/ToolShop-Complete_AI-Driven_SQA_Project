# Design compliance review (A9) — DESIGN-R1 companion

Design files: 02-architecture, 03-data-model, 04-interfaces, 05-adr. SRS: v1.2.

## P1 requirements

| SRS ID | Status | Action |
| --- | --- | --- |
| FR-AUTH-01 | Compliant | UI login interface IF-24 |
| FR-AUTH-02 | Compliant | IF-01 + auth flow |
| FR-AUTH-03 | Compliant | UI message recorded |
| FR-AUTH-04 | Partial | API empty login covered; UI empty submit [verify] |
| FR-AUTH-05 | Compliant | Register page inventoried |
| FR-AUTH-06 | Compliant | IF-02 |
| FR-AUTH-07 | Compliant | Password 422 messages |
| FR-AUTH-08 | Compliant | Age 422 |
| FR-AUTH-11 | Compliant | IF-05 |
| FR-CAT-01 | Compliant | IF-07 / IF-25 |
| FR-CAT-02 | Compliant | page size 9 |
| FR-CAT-03 | Compliant | IF-08 |
| FR-CAT-06 | Compliant | sort price |
| FR-CAT-08 | Compliant | category filters |
| FR-CAT-12 | Compliant | out of stock verified |
| FR-PROD-01 | Compliant | product route |
| FR-PROD-02 | Compliant | detail fields |
| FR-PROD-05 | Partial | UI quantity; min 1 [verify] on UI minus button |
| FR-CART-01 | Compliant | add to cart |
| FR-CART-02 | Compliant | IF-13 |
| FR-CART-03 | Compliant | qty 0 |
| FR-CART-04 | Compliant | qty 100 |
| FR-CART-05 | Compliant | bad product |
| FR-CART-06 | Compliant | IF-15 |
| FR-CART-07 | Compliant | IF-15 |
| FR-CHK-01 | Compliant | IF-18 |
| FR-CHK-02 | Compliant | IF-19 |
| FR-CHK-03 | Compliant | 422 fields |
| FR-CHK-04 | Compliant | spec enum |
| FR-CHK-05 | Compliant | IF-16 |
| FR-CHK-06 | Compliant | card 422 |
| FR-CHK-09 | Compliant | guest invoice total 14.15 for qty 1 |
| FR-CHK-10 | Compliant | IF-19 |
| FR-ACC-01 | Compliant | IF-03 |
| FR-ACC-02 | Compliant | 401 |
| FR-ACC-05 | Compliant | 403 |
| FR-ACC-06 | Compliant | 403 |
| FR-ACC-07 | Compliant | 401 |
| FR-CON-01 | Compliant | contact page |
| FR-CON-02 | Compliant | IF-20 |
| FR-CON-04 | Compliant | IF-20 |
| FR-ADM-01 | Compliant | IF-22 |
| FR-ADM-03 | Conflict | DELETE needs auth, but POST brand/category succeeded without auth |
| API-01 | Compliant | |
| API-02 | Compliant | |
| API-03 | Compliant | |
| API-04 | Compliant | |
| API-05 | Compliant | |
| API-06 | Compliant | |
| API-07 | Compliant | |
| API-08 | Compliant | |
| API-10 | Compliant | |

## Design parts no requirement asks for
- HTTP QUERY method variants
- `/sales-stream` SSE
- TOTP setup/verify
- Invoice PDF download
- Compare button
- Live shop activity widget
- Course promo banner

## Action
Keep FR-ADM-03 as Conflict until product owners say whether public catalog writes are intended. Automate the normal site; file the write-without-auth behaviour as a defect.
