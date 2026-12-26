# Defect summary (B9)

Environment for confirmation: normal Sprint 5 API/UI on 2026-12-27, plus notes for the buggy pair.

GitHub Issues: open these after the repo is public. Links go here.

| ID | Title | SRS | Severity | Environment | Status |
| --- | --- | --- | --- | --- | --- |
| DEF-01 | Unauthenticated POST /brands creates a brand | FR-ADM-03 | High | api.practicesoftwaretesting.com | Open |
| DEF-02 | Unauthenticated POST /categories creates a category | FR-ADM-03 | High | api.practicesoftwaretesting.com | Open |
| DEF-03 | POST /payment/check with empty body returns success | FR-CHK-06, API-10 | Medium | api.practicesoftwaretesting.com | Open |
| DEF-04 | Contact attachment help says files must be 0kb | FR-CON-01 | Low | practicesoftwaretesting.com/contact | Open |
| DEF-05 | Brief/OpenAPI URL /docs/api-docs.json returns 404 | API-11 | Low | api.practicesoftwaretesting.com | Open (docs) |
| DEF-06 | Catalog shows leftover qa-* brands and categories from other testers | FR-CAT-08, FR-CAT-09 | Medium | practicesoftwaretesting.com | Open (shared env) |
| DEF-07 | Login password-reveal button has no accessible name | NFR-07 | Medium | /auth/login | Open |

## DEF-01 Unauthenticated brand create
- Steps: `POST https://api.practicesoftwaretesting.com/brands` with `{"name":"...","slug":"..."}` and no Authorization header.
- Expected: 401 or 403.
- Actual: 201 and a new brand id.
- Evidence: live probe 2026-12-27; suite test `FR-ADM-03 unauthenticated brand create`.
- Cleanup: brand deleted with admin token after the probe.

## DEF-02 Unauthenticated category create
- Steps: `POST /categories` with name and slug, no token.
- Expected: 401 or 403.
- Actual: 201.
- Cleanup: category deleted with admin token.

## DEF-03 Empty payment check succeeds
- Steps: `POST /payment/check` with `{}`.
- Expected: 422 missing payment_method / payment_details.
- Actual: 200 `Payment was successful`.

## DEF-04 Contact attachment copy
- Steps: Open `/contact`.
- Expected: a usable file-size limit.
- Actual: `Only files with the txt extension are allowed, and files must be 0kb.`

## DEF-05 OpenAPI URL
- Steps: GET `https://api.practicesoftwaretesting.com/docs/api-docs.json`
- Expected from the course brief: the spec.
- Actual: 404. Working URL: `/docs?api-docs.json`.

## DEF-06 Shared catalog pollution
- Steps: Open home filters.
- Expected: seed catalog only.
- Actual: many `qa-*` brands and categories from other testers.

## DEF-07 Password reveal button name
- Steps: Open `/auth/login`, run axe.
- Expected: icon button has an accessible name.
- Actual: axe critical `button-name` on `button.btn-outline-secondary`.

Buggy site: use https://with-bugs.practicesoftwaretesting.com for extra hunting; automation stays on the normal site.
