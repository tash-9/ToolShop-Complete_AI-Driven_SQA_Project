# Toolshop AI-driven QA project

QA project for [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/) (Sprint 5).

- UI: https://practicesoftwaretesting.com
- API: https://api.practicesoftwaretesting.com
- AI tool: Cursor Grok 4.7
- Automation: Playwright + JavaScript

## Setup (about 10 minutes)

1. Install Node.js 22+.
2. Clone this repository.
3. Copy environment file:

```bash
copy .env.example .env
```

On macOS/Linux use `cp .env.example .env`.

4. Optional: put your own `USER_EMAIL` / `USER_PASSWORD` in `.env`. If they are empty, setup registers a unique user.
5. Optional admin checks: set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` only. Never commit `.env`.
6. Install and run:

```bash
npm install
npx playwright install
npx playwright test
```

## How to run

| Command | What it does |
| --- | --- |
| `npx playwright test` | Setup + API + UI (P1 UI also on Firefox and WebKit) |
| `npm run test:api` | API project only |
| `npm run test:ui` | Chromium UI only |
| `npm run test:report` | Open the HTML report |

## What is in the repo

- `docs/01-srs.md` … `docs/14-test-summary.md` — requirements through summary
- `docs/00-ai-usage-log.md` and `docs/00-ai-review-log.md` — AI evidence
- `src/pages`, `src/api`, `src/fixtures` — Page Objects, API client, fixtures
- `tests/ui`, `tests/api` — automated tests
- `.github/workflows/tests.yml` — CI
- `toolshop/` — Sprint 5 Docker stack used by CI

## Demo video

https://drive.google.com/drive/folders/1Dz1C4WVig9Ei4v9wrmJL_wJdaA0Ipu3T

## Notes

- Automate the normal site. Use https://with-bugs.practicesoftwaretesting.com only for extra defect hunting.
- Do not change or delete other people’s data.
- The course brief OpenAPI URL `/docs/api-docs.json` returned 404 on 2026-12-27. The saved spec came from `/docs?api-docs.json`.
- GitHub-hosted runners get a Cloudflare bot check on the public UI, so the login form never appears. CI starts the official Sprint 5 Docker images (`toolshop/docker-compose.yml`) and runs the same suite at `http://localhost:4200` / `http://localhost:8091`. Local `npx playwright test` still uses the public URLs from `.env`.
- Optional GitHub Secrets: `USER_EMAIL`, `USER_PASSWORD`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`. If user secrets are empty or do not match the CI database, setup registers a unique user.
