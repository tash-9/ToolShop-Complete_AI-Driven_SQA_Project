# Test summary report (B11)

## Results
Local full suite on 2026-12-27: **147 passed, 0 failed** on the stable runs (setup + API + Chromium + P1 Firefox/WebKit). One intermediate run failed 14 UI tests under heavy parallel load; those flakes were fixed and the suite passed twice more.

## Coverage
- SRS P1 requirements are mapped in `docs/13-traceability.md`.
- 100 manual cases in `docs/10-test-cases.csv`.
- 33+ Given/When/Then scenarios in `docs/09-acceptance/`.
- Automation: 40 UI + 50 API tests, one E2E checkout, one invoice isolation test, axe smoke on login and home.

## Open defects
See `docs/12-defect-summary.md`. Highest: unauthenticated brand/category create; empty payment check success; login password button missing accessible name.

## Risks
Shared database resets change product IDs and totals. Tokens last 300 seconds. Other testers pollute filters with `qa-*` data.

## Go / no-go
**Conditional go** for a practice release of the normal site: P1 automated checks passed. No-go for a real shop until DEF-01 and DEF-02 (unauthenticated catalog writes) are fixed.

## Reflection — where the AI was wrong
1. The brief OpenAPI URL was trusted first; live GET returned 404. Caught by calling the URL.
2. Login failure was drafted as API `Unauthorized` for the UI. The screen shows `Invalid email or password`.
3. POST `/brands` was treated as admin-only from typical shop design. Live call returned 201 without a token.
4. Favourite create was assumed to return 200. Live API returned 201.
5. Authenticated invoice create was assumed to return 200. Live API returned 201.
6. Hardcoded product IDs broke after a same-day database reset. Caught when the product page rendered without a name.
7. Two registrations in the same millisecond reused one email and got 409. Caught by the isolation test.
8. CI setup waited 60s for `[data-test="email"]`. The public login page never rendered on the GitHub runner because Cloudflare served a bot check. Caught from the Actions log; CI now runs the same suite against local Sprint 5 Docker.

Student: add your own review notes before submission.
