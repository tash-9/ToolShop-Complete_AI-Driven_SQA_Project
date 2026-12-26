# Execution report (B8)

Environment: public Toolshop Sprint 5, 2026-12-27.  
Command: `npx playwright test`  
Projects: setup, api, chromium, firefox (@p1), webkit (@p1)

## Three full runs

| Run | Passed | Failed | Notes |
| --- | --- | --- | --- |
| 1 | 147 | 0 | First green full suite after product-id lookup fix. 3.1 min |
| 2 | 133 | 14 | 6 workers overloaded the public UI; sort/pagination raced; some WebKit targets crashed |
| 2b | 147 | 0 | After workers=3, retries=1, and waits on catalog updates. 2.5 min |
| 3 | 147 | 0 | Repeat of the fixed suite. 2.9 min |

The brief asks for three full runs. Run 2 is kept as the flaky evidence. Runs 1, 2b, and 3 are the stable results after the fixes.

## Pass/fail per SRS ID (stable runs)

| SRS ID | Result |
| --- | --- |
| FR-AUTH-01 | Pass |
| FR-AUTH-02 | Pass |
| FR-AUTH-03 | Pass |
| FR-AUTH-04 | Pass |
| FR-AUTH-05 | Pass |
| FR-AUTH-06 | Pass |
| FR-AUTH-07 | Pass |
| FR-AUTH-08 | Pass |
| FR-AUTH-11 | Pass |
| FR-CAT-01 | Pass |
| FR-CAT-02 | Pass |
| FR-CAT-03 | Pass |
| FR-CAT-06 | Pass |
| FR-CAT-08 | Pass |
| FR-CAT-12 | Pass |
| FR-PROD-01 | Pass |
| FR-PROD-02 | Pass |
| FR-PROD-05 | Pass |
| FR-CART-01 | Pass |
| FR-CART-02 | Pass |
| FR-CART-03 | Pass |
| FR-CART-04 | Pass |
| FR-CART-05 | Pass |
| FR-CHK-01 | Pass |
| FR-CHK-10 | Pass |
| FR-ACC-01 | Pass |
| FR-ACC-05 | Pass |
| FR-CON-01 | Pass |
| FR-CON-04 | Pass |
| FR-ADM-01 | Pass |
| API-01 | Pass |
| NFR-07 | Pass with known DEF-07 logged |
| NFR-08 | Pass |
| NFR-09 | Pass |

## Flaky tests

| Test | Observation | Action |
| --- | --- | --- |
| Product page open with hardcoded id | Failed after shared DB reset changed product IDs | Fixed: look up Combination Pliers by name |
| Auth setup register | One 500 `Something went wrong` | Setup reuses saved credentials and retries register |
| Isolation register | Two users created in the same millisecond collided | Unique email now includes a random suffix |
| FR-CAT-06 price sort | Assertion ran before the new product list rendered | Poll until prices are ordered |
| FR-CAT-02 pagination | Next page still showed the previous first product | Wait until the first product name changes |
| Parallel UI load | 6 workers caused timeouts and a WebKit crash | workers=3 locally, 2 in CI, retries=1 |
| CI setup timeout on `[data-test="email"]` | GitHub runner got a Cloudflare check instead of the login form; 146 tests did not run | CI starts local Sprint 5 Docker; setup injects the API token instead of filling the public login form |

No test is quarantined after these fixes.

## CI-equivalent local run (2026-12-28)

Docker Sprint 5 stack, `BASE_URL=http://localhost:4200`, `API_URL=http://localhost:8091`: **147 passed, 0 failed** in 3.3 min. Public-site setup plus login/account smoke also passed after the token-injection change.
