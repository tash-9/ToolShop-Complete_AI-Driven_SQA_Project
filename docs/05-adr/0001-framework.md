# ADR 0001 — Test framework

## Status
Accepted — 2026-12-27

## Context
The brief requires Playwright with JavaScript or TypeScript. The app has a UI and a REST API. P1 UI tests must run on Chromium, Firefox, and WebKit.

## Options
1. **Playwright + JavaScript** — matches `playwright.config.js` in the brief, one runner for UI and API, built-in browser projects.
2. **Playwright + TypeScript** — stronger types, extra compile step.
3. **Cypress + a separate API tool** — weaker multi-browser story for this brief; two stacks.

## Decision
Playwright with JavaScript.

## Why
- Brief lists `playwright.config.js`.
- One framework covers UI, API, traces, and HTML reports.
- JavaScript keeps setup short for a 10-minute clone-and-run.

## Consequences
Page objects and the API client are `.js` modules. Types are not checked at compile time; tests must assert response shapes.
