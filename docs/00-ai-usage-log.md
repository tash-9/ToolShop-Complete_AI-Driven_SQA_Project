# AI usage log

| Task | Tool and model | Prompt file | What the AI produced | What you changed | Time saved (estimate) |
| --- | --- | --- | --- | --- | --- |
| A1 | Cursor Grok 4.7 | docs/prompts (setup) | Repo skeleton, AGENTS.md, reviewer, skills, .env.example | Pointed OpenAPI to the live URL after the brief URL 404’d | 1 h |
| A2 | Cursor Grok 4.7 | docs/prompts/01-srs.md | SRS v1.0 from live inventory + OpenAPI | Kept only behaviours seen in the app or spec; tagged assumptions | 2 h |
| A3 | Cursor Grok 4.7 | docs/prompts/02-srs-review.md | SRS-R1 findings | Accepted live-app corrections; rejected invented extras | 1 h |
| A4 | Cursor Grok 4.7 | docs/prompts/03-architecture.md | Architecture + full endpoint table | Auth column corrected from live 401/403 checks | 1.5 h |
| A5 | Cursor Grok 4.7 | (design) | DFDs, ER model, test ideas | Cardinalities limited to spec + observed payloads | 1.5 h |
| A6 | Cursor Grok 4.7 | (interfaces) | IF-01… interface catalogue | Error cases taken from live responses | 1.5 h |
| A7 | Cursor Grok 4.7 | (verification) | verify-log draft | Human/live checks recorded; defects separated from SRS gaps | 1 h |
| A8 | Cursor Grok 4.7 | (ADR) | Framework and auth ADRs | Chose Playwright JS + API setup | 0.5 h |
| A9 | Cursor Grok 4.7 | (compliance) | DESIGN-R1 compliance table | P1 rows checked against SRS v1.2 | 1 h |
| A10 | Cursor Grok 4.7 | (strategy) | QA strategy v1 + review | Exit criteria made numeric | 1.5 h |
| B1 | Cursor Grok 4.7 | (test plan) | Test plan | Environments set to public Toolshop + .env | 1.5 h |
| B2 | Cursor Grok 4.7 | (acceptance) | .feature files | Messages copied from live UI/API | 1.5 h |
| B3 | Cursor Grok 4.7 | docs/prompts/04-test-cases.md | 80 test cases | Techniques labelled; data uses live IDs only as examples | 2 h |
| B4 | Cursor Grok 4.7 | (TC review) | TC-R1 findings | Duplicates and vague expects decided | 1 h |
| B5 | Cursor Grok 4.7 | docs/prompts/05-automation.md | POM, API client, fixtures | Locators taken from live `data-test` attributes | 2 h |
| B6 | Cursor Grok 4.7 | docs/prompts/05-automation.md | UI + API tests | Assertions kept to observed messages | 4 h |
| B7 | Cursor Grok 4.7 | (CI) | GitHub Actions workflow | Secrets, not committed passwords | 0.5 h |
| B8 | Cursor Grok 4.7 | (execution) | Execution report draft | Fill after real runs | 1 h |
| B9 | Cursor Grok 4.7 | (defects) | Defect summary | Only defects reproduced on the live API/UI | 1 h |
| B10 | Cursor Grok 4.7 | .agents/skills/trace-requirement | RTM | P1 coverage checked against tests | 1 h |
| B11 | Cursor Grok 4.7 | (summary) | Test summary + reflection | Reflection lists real AI mistakes from this run | 1 h |
| CI fix | Cursor Grok 4.7 | (CI failure log) | Docker CI stack, token-based setup | Kept local runs on the public site; CI uses localhost because Cloudflare blocks GitHub runners | 1 h |

