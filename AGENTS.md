# Toolshop QA project — agent rules

## App
- UI under test: https://practicesoftwaretesting.com (Sprint 5 / v5.0)
- API under test: https://api.practicesoftwaretesting.com
- CI: GitHub-hosted runners cannot use the public UI (Cloudflare bot check). The workflow starts `toolshop/docker-compose.yml` and sets `BASE_URL=http://localhost:4200`, `API_URL=http://localhost:8091`.
- OpenAPI: `docs/evidence/openapi.json` (live URL is `https://api.practicesoftwaretesting.com/docs?api-docs.json`)
- Buggy pair for defect hunting only: https://with-bugs.practicesoftwaretesting.com and https://api-with-bugs.practicesoftwaretesting.com
- TicketTrail is out of scope.

## Stack
- Playwright + JavaScript
- Page Object Model in `src/pages/`
- API client in `src/api/`
- Fixtures in `src/fixtures/`
- Config from `.env` (`BASE_URL`, `API_URL`, credentials)

## Coding rules
- Prefer `data-test` locators. Do not use brittle XPath.
- Every test, case, scenario, design note, and bug cites an SRS ID (`FR-*`, `API-*`, `NFR-*`).
- Tests must be independent. Create carts, users, and invoices through the API. Clean up data this suite created.
- Never change or delete another person's catalog, account, invoice, or message.
- Never weaken an assertion to make a test pass. A failure may be a real defect.
- Passwords and tokens live only in `.env` or GitHub Secrets. Never put them in Git, prompts, screenshots of `.env`, or docs.

## Never invent endpoints
- Use only paths present in `docs/evidence/openapi.json` or observed in the live network tab.
- If a field, message, or status code was not seen, mark it `[verify]`. Do not guess.
- The brief URL `https://api.practicesoftwaretesting.com/docs/api-docs.json` returned 404 on 2026-12-27. Use the saved spec.

## Review
- The AI drafts. The student decides. Record decisions in `docs/00-ai-review-log.md`.
- Save important prompts in `docs/prompts/`.
