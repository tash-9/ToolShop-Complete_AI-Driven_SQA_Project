# AI review log

Student: decide each row again before submission. These decisions were drafted from live checks on 2026-12-27.

## SRS-R1

| Finding | Severity | Decision | Reason |
| --- | --- | --- | --- |
| SRS-R1-01 Brief OpenAPI URL 404 | High | Accepted | Live GET `/docs/api-docs.json` returned 404; spec saved from `/docs?api-docs.json` |
| SRS-R1-02 Login UI message was assumed as API `Unauthorized` | High | Changed | UI shows `Invalid email or password`; API body is `Unauthorized` |
| SRS-R1-03 Token lifetime guessed as 5 minutes without source | Medium | Changed | Login response `expires_in` is 300 |
| SRS-R1-04 Cart max quantity missing | High | Accepted | Live 99 accepted, 100 rejected |
| SRS-R1-05 Password policy only said “8 characters” | High | Changed | UI and API also require upper, lower, number, symbol |
| SRS-R1-06 Age 18 rule missing | High | Accepted | Register dob 2015 returned `Customer must be 18 years old.` |
| SRS-R1-07 Catalog page size omitted | Medium | Accepted | `per_page` 9 observed |
| SRS-R1-08 “Search is fast” NFR | Medium | Changed | Replaced with under 2 seconds |
| SRS-R1-09 Google login as P1 | Medium | Rejected | Third-party flow is out of scope for this project |
| SRS-R1-10 Invented `POST /users/login` field `username` | High | Rejected | Spec and live body use `email` |
| SRS-R1-11 Duplicate email treated as confirmed 409 | Medium | Changed | Spec lists 409; live duplicate not re-run; kept as [verify] |
| SRS-R1-12 Out of stock not required | Medium | Accepted | Long Nose Pliers shows Out of stock |

## DESIGN-R1

| Finding | Severity | Decision | Reason |
| --- | --- | --- | --- |
| DESIGN-R1-01 POST /brands marked admin-only | High | Changed | Live unauthenticated POST returned 201 |
| DESIGN-R1-02 POST /categories marked admin-only | High | Changed | Live unauthenticated POST returned 201 |
| DESIGN-R1-03 DELETE brand marked public | High | Changed | Spec requires apiAuth |
| DESIGN-R1-04 Customer GET /users listed as 401 | Medium | Changed | Live customer token returned 403 |
| DESIGN-R1-05 Cart GET described as authenticated | Medium | Rejected | Live GET /carts/{id} worked with no token |
| DESIGN-R1-06 Invoice guest missing guest_email | High | Accepted | Live 422 listed guest_email, guest_first_name, guest_last_name |
| DESIGN-R1-07 Payment check empty body assumed 422 | Medium | Changed | Live empty body returned 200 success |
| DESIGN-R1-08 HTTP QUERY endpoints omitted | Low | Accepted | Spec includes QUERY variants; UI uses GET |
| DESIGN-R1-09 ER diagram added Warehouse entity | Low | Rejected | No warehouse API or screen |
| DESIGN-R1-10 DFD store “Payment gateway” as internal DB | Medium | Changed | Payment is an API process, not a local table we can see |
| DESIGN-R1-11 Forgot-password empty body 400 | Low | Changed | Live empty body returned 404 |
| DESIGN-R1-12 TOTP required for customer login | Medium | Rejected | Demo customer totp_enabled false; login worked without TOTP |

## STRATEGY-R1

| Finding | Severity | Decision | Reason |
| --- | --- | --- | --- |
| STRATEGY-R1-01 Exit criterion “all tests pass” | High | Changed | Need numeric P1 pass rate and open Sev-1 count |
| STRATEGY-R1-02 Risk “slow CI” without app link | Low | Rejected | Not specific to Toolshop shared data |
| STRATEGY-R1-03 Shared catalog pollution risk missing | High | Accepted | Home filters already show other testers’ qa-* categories |
| STRATEGY-R1-04 Token expiry during long UI run missing | High | Accepted | expires_in 300 |
| STRATEGY-R1-05 Use production admin to delete seed products in cleanup | High | Rejected | Must not delete other people’s data |
| STRATEGY-R1-06 No accessibility in the mix | Medium | Accepted | Brief requires axe smoke |
| STRATEGY-R1-07 Performance only “Lighthouse 90” | Medium | Changed | Use API under 2 s, matching NFR-01 |
| STRATEGY-R1-08 Buggy environment used for automation | High | Rejected | Brief: automate the normal version |

## TC-R1

| Finding | Severity | Decision | Reason |
| --- | --- | --- | --- |
| TC-R1-01 Two cases both “login with valid user” | Low | Accepted | Duplicate removed; one UI, one API kept with different IDs |
| TC-R1-02 Expected “error shown” on bad login | High | Changed | Must be `Invalid email or password` |
| TC-R1-03 No quantity 99/100 boundary | High | Accepted | Added BVA cases |
| TC-R1-04 No customer vs admin decision table | High | Accepted | Added role matrix cases |
| TC-R1-05 Checkout state machine missing | Medium | Accepted | Added cart → pay → invoice states |
| TC-R1-06 Case deletes seed product Combination Pliers | High | Rejected | Shared data; isolation rule |
| TC-R1-07 Search expected “results appear instantly” | Medium | Changed | Expect Combination Pliers visible |
| TC-R1-08 No data-isolation case | High | Accepted | Added invoice isolation case |
| TC-R1-09 Password 7/8/9 missing | Medium | Accepted | BVA on min length 8 |
| TC-R1-10 Contact expected HTTP 201 | Low | Changed | Live POST /messages returned 200 |
| TC-R1-11 Use real customer password in CSV | High | Rejected | Secrets stay in .env |
| TC-R1-12 Firefox not mentioned for P1 UI | Medium | Accepted | NFR-09 requires three browsers |

## CI-R1 (draft — student decides)

| Finding | Severity | Decision | Reason |
| --- | --- | --- | --- |
| CI-R1-01 Setup timeout waiting for login email on GitHub Actions | High | Accepted | Public UI served a Cloudflare check to the runner; CI now starts Sprint 5 Docker and setup injects the API token |

Finding count: 45. Rejected: 10 (SRS-R1-09, SRS-R1-10, DESIGN-R1-05, DESIGN-R1-09, DESIGN-R1-12, STRATEGY-R1-02, STRATEGY-R1-05, STRATEGY-R1-08, TC-R1-06, TC-R1-11).
