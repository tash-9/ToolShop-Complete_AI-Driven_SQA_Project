# QA strategy v2 (A10)

## Goal
Show that Toolshop P1 journeys work on the public Sprint 5 UI and API, and that defects are reported with SRS IDs.

## Risk table

| Risk | Impact | Likelihood | Score | Priority | SRS IDs | Mitigation |
| --- | --- | --- | --- | --- | --- | --- |
| Shared catalog polluted by other testers | High | High | 9 | P1 | FR-CAT-01, FR-CAT-08 | Assert seed products; do not depend on qa-* filters |
| Token expires during suite | High | Medium | 6 | P1 | API-01, NFR-06 | API login in setup; refresh if needed |
| Tests mutate shared products | High | Medium | 6 | P1 | FR-ADM-03 | Create/delete only suite data |
| UI/API message mismatch hides defects | Medium | High | 6 | P1 | FR-AUTH-03 | Assert UI text for UI tests, API body for API tests |
| Checkout depends on postcode lookup | Medium | Medium | 4 | P2 | FR-CHK-07 | Use looked-up NL address |
| Unauthenticated catalog writes | High | High | 9 | P1 | FR-ADM-03 | Defect report; do not use as a test helper |
| Flaky Angular load | Medium | Medium | 4 | P2 | NFR-09 | Wait for `data-test` nodes, not timeouts only |
| Secrets committed | High | Low | 3 | P1 | NFR-11 | `.env` gitignored; CI secrets |
| Public UI blocks GitHub runners | High | High | 9 | P1 | FR-AUTH-01, NFR-09 | CI starts local Sprint 5 Docker; local runs still use the public site |

## Test mix
- API: auth, catalog, cart, checkout, contact, access control
- UI: catalog, product, login, contact, cart, one checkout journey
- E2E: login → add to cart → checkout
- Isolation: two users / invoices
- a11y: axe smoke on home and login
- Browsers: P1 UI on Chromium, Firefox, WebKit
- Manual: Google login, PDF, language, buggy site for extra defects

## Entry criteria
- SRS v1.2 reviewed
- `.env` present or setup can register a user
- Public UI and API reachable

## Exit criteria
- 100% of P1 requirements have at least one executed test
- P1 automated tests pass on Chromium; P1 UI also run on Firefox and WebKit
- No open Severity-1 defect without a written waiver
- HTML report stored
- No secrets in Git

## Suspension
Stop if the public API is down for more than 15 minutes or login of a newly registered user fails for environment reasons.
