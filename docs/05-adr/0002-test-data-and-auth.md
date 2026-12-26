# ADR 0002 — Test data and auth

## Status
Accepted — 2026-12-27

## Context
Toolshop is a shared public demo. Tokens last 300 seconds. The brief says use your own registered account and never change other people’s data.

## Options
1. Reuse the published demo customer for every test.
2. Register a unique user per run in global setup; store credentials in `.env` / process env; login once and reuse `storageState`.
3. Log in through the UI before every test.

## Decision
Option 2. Global setup registers a unique user if `USER_EMAIL` is empty or the saved login fails, logs in through the API, writes the JWT into `auth-token` / `token` in localStorage, and saves `.auth/user.json`. Carts and invoices are created through the API. Cleanup deletes only carts and users this suite created. Admin credentials, if used, come from `.env` / GitHub Secrets and are used only for read checks or deleting suite-created leftovers.

CI cannot open the public login page: GitHub-hosted runners receive a Cloudflare bot check, so `[data-test="email"]` never appears. The workflow starts the official Sprint 5 Docker images and points `BASE_URL` / `API_URL` at localhost. Local runs still target the public site.

## Why
- Isolation from other students.
- Faster than UI login on every test.
- Secrets stay out of Git.

## Consequences
CI needs no committed password. Tests that need admin skip if `ADMIN_EMAIL` is unset. Token refresh is required if a run exceeds 5 minutes.
