# Architecture

## Design overview

```text
GitHub Actions
  ├── Quality job: TypeScript -> ESLint
  └── Browser matrix
        └── Playwright Test Runner
              ├── UI tests -> Page Objects -> Browser
              ├── API tests -> ToolshopApi -> REST API
              └── Fixtures -> shared, test-scoped dependencies
```

## Architectural boundaries

- `tests/` contains intent and assertions. It should read like a business scenario.
- `src/pages/` encapsulates UI selectors and user actions. Page objects do not own test assertions.
- `src/api/` owns HTTP operations, endpoint paths, API types, and response-shape guards.
- `src/fixtures/` composes Playwright's built-in fixtures with application-specific dependencies.
- `src/config/` validates environment configuration at process startup.
- `docs/` records strategy, coverage, setup, and decisions.

## Why these boundaries?

A test should describe **what** behavior is being verified. A page object should describe **how** the user interacts with a page. The API client should describe **how** the backend is called. Keeping those concerns separate makes a change to a locator or endpoint less likely to rewrite business assertions.

## Fixture lifecycle

Playwright creates a fresh browser context and page per test by default. Our custom fixtures are lazy and test-scoped. The `api` fixture wraps Playwright's `APIRequestContext`, which provides request isolation and automatic cleanup through the runner's fixture lifecycle.

## Reliability model

1. Prefer accessible roles and labels.
2. Use `data-test` where the application exposes a stable test hook.
3. Avoid fixed sleeps. Wait for observable state using Playwright's auto-waiting assertions.
4. Keep tests independent; do not rely on execution order or shared mutable accounts.
5. Use read-only API checks by default against the public shared environment.
6. Capture trace, screenshot, video, HTML, and JUnit evidence on failures.

## Test data and environment

- Public catalog tests use existing read-only demo data.
- Authenticated tests are opt-in and use environment variables.
- No credentials are committed.
- No destructive test data setup is run against the shared public environment.
- A dedicated isolated environment should be used before introducing create/update/delete tests.

## Known boundary

This repository tests a third-party public application. It does not control backend data, release timing, rate limits, or uptime. A red test may indicate a product defect, an environment incident, a contract change, or an automation defect. Triage must inspect trace, request/response, and current application behavior before assigning cause.
