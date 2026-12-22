# Toolshop E2E — TypeScript + Playwright

A portfolio-oriented UI and API automation framework for [Practice Software Testing](https://practicesoftwaretesting.com/).

> **Status:** Framework scaffold and first test slice implemented. The live target was researched, but live browser/API execution was unavailable in the build environment. Review `docs/API-RECONNAISSANCE.md` and complete the first-run verification before describing the suite as passing.

## What this repository demonstrates

- TypeScript strict mode and typed API models.
- Playwright Test runner, fixtures, assertions, tracing, and reporting.
- Page Object Model with a small, intentional abstraction boundary.
- API testing through Playwright `APIRequestContext`.
- Lightweight response-shape validation.
- Cross-browser smoke coverage.
- GitHub Actions quality gates and browser matrix.
- Architecture Decision Record (ADR) and test strategy documentation.

## Quick start

```bash
npm install
npx playwright install
cp .env.example .env
npm run typecheck
npm run lint
npm test
npm run report
```

After the first `npm install`, commit `package-lock.json` so CI installs are reproducible.

## Commands

| Command                     | Purpose                            |
| --------------------------- | ---------------------------------- |
| `npm test`                  | Run all tests                      |
| `npm run test:smoke`        | Run `@smoke` tests                 |
| `npm run test:ui`           | UI tests                           |
| `npm run test:api`          | API tests                          |
| `npm run test:chromium`     | Chromium project                   |
| `npm run test:all-browsers` | Chromium, Firefox, WebKit projects |
| `npm run typecheck`         | TypeScript compiler                |
| `npm run lint`              | ESLint                             |
| `npm run check`             | Typecheck, lint, full test suite   |
| `npm run report`            | Open HTML report                   |

## Architecture

```text
tests/
  api/                 API contract/smoke tests
  ui/                  Browser-facing behavior tests
src/
  api/                 API client, endpoint map, types, guards
  config/               Environment validation
  fixtures/             Playwright fixture composition
  pages/                Page Objects
docs/
  ADR-001-framework-architecture.md
  ARCHITECTURE.md
  API-RECONNAISSANCE.md
  COVERAGE-MATRIX.md
  SETUP.md
  TEST-STRATEGY.md
  ENGINEERING-WALKTHROUGH.md
  INTERVIEW-GUIDE.md
.github/workflows/
  ci.yml
```

Detailed rationale: [`docs/ADR-001-framework-architecture.md`](docs/ADR-001-framework-architecture.md).

## Test target and reconnaissance

- UI: https://practicesoftwaretesting.com/
- API docs: https://api.practicesoftwaretesting.com/api/documentation
- Official source: https://github.com/testsmith-io/practice-software-testing

See [`docs/API-RECONNAISSANCE.md`](docs/API-RECONNAISSANCE.md) for verified facts, candidate endpoint assumptions, and the remaining live verification steps.

## CI

GitHub Actions runs typecheck/lint and a Chromium/Firefox/WebKit matrix. Cross-browser projects intentionally run only tests tagged `@cross-browser`; the complete functional suite runs in Chromium. Reports, traces, screenshots, and videos are uploaded even when tests fail.

Optional authenticated tests require GitHub Actions secrets `E2E_USER_EMAIL` and `E2E_USER_PASSWORD`. No credentials belong in source control.

## Engineering principles

1. Assert observable behavior, not implementation details.
2. Prefer accessible locators; use `data-test` when confirmed stable.
3. Never use fixed sleeps as synchronization.
4. Keep tests independent and safe for a shared public environment.
5. Do not create or mutate shared demo data in CI without a dedicated strategy.
6. Treat a failing test as a signal to investigate, not automatic proof of a product defect.

## Next implementation increments

1. Complete live DOM and OpenAPI verification.
2. Add product detail and search-result assertions based on confirmed selectors.
3. Add cart tests with isolated data or deterministic cleanup.
4. Add authenticated profile/favorites tests using a dedicated account.
5. Pin the OpenAPI specification and introduce generated types or full schema validation.
6. Add accessibility checks (axe) and visual regression only when the baselines and maintenance policy are defined.

## License

An MIT license is included for this automation repository. Do not imply affiliation with the Practice Software Testing project or relicense its application assets.
