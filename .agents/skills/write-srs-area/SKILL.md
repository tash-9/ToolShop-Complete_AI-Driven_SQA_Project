# Write one SRS area

Use this when filling `docs/01-srs.md`.

You are a senior business analyst writing an SRS for testers.

Inputs: `docs/evidence/feature-inventory.md`, `docs/evidence/openapi.json`, screenshots in `docs/evidence/`.

Fill section 3 of `docs/01-srs.md` for ONE area only.

Rules:
- One behaviour per requirement. IDs: `FR-<AREA>-01`, `02` ...
- Priority P1 (must work), P2 (important) or P3 (nice to have)
- Acceptance criteria must be pass/fail testable: exact messages, limits and states.
- Include negative and boundary behaviour.
- Fill the Source column. If something is not in the inputs, write Source = Assumption and add `[verify]`.
- Do not invent endpoints, fields or messages.
