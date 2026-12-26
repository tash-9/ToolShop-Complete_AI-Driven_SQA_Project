# Test plan (B1)

Reviewed once (STRATEGY/plan). Student decision: accepted with environments limited to public Toolshop.

## Scope
In: Sprint 5 UI + API, guest/customer/admin as specified in the SRS.  
Out: Google OAuth completion, load test (k6 bonus), TicketTrail.

## Approach
Risk-based. API first for contracts, UI for user-visible messages, one E2E purchase, isolation, axe smoke.

## Test levels
- Component/API contract
- UI functional
- End-to-end journey
- Accessibility smoke
- Cross-browser P1

## Environments
| Name | UI | API |
| --- | --- | --- |
| Normal (automation) | https://practicesoftwaretesting.com | https://api.practicesoftwaretesting.com |
| CI (GitHub Actions) | http://localhost:4200 (Sprint 5 Docker UI) | http://localhost:8091 (Sprint 5 Docker API) |
| Buggy (defect hunt) | https://with-bugs.practicesoftwaretesting.com | https://api-with-bugs.practicesoftwaretesting.com |

Config: `.env` from `.env.example`. CI uses Docker because the public UI shows a Cloudflare bot check to GitHub-hosted runners.

## Schedule
A1–A10 design, B1–B4 cases, B5–B7 automation/CI, B8–B11 report. Dates follow the instructor deadline.

## Roles
Student: decide reviews, run tests, file defects.  
AI: draft only.

## Risks and mitigations
See `docs/07-qa-strategy.md`.

## Entry / exit / suspension
Same measurable criteria as the QA strategy v2.

## Deliverables
All files in the brief repo structure, HTML report, defect summary, RTM, 5-minute video.
