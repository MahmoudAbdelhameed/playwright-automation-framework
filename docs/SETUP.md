# Setup and execution

## Prerequisites

- Node.js 20 or newer (Node 22 recommended)
- npm
- Git

## Install

```bash
git clone <your-repository-url>
cd toolshop-playwright-ts
npm ci
npx playwright install
cp .env.example .env
```

If this is the first install and no `package-lock.json` exists yet, run `npm install` once; commit the generated lockfile. Thereafter use `npm ci` locally and in CI.

## Run

```bash
npm test
npm run test:smoke
npm run test:ui
npm run test:api
npm run test:chromium
npm run test:all-browsers
npm run typecheck
npm run lint
npm run check
npm run report
```

## Optional authenticated test

Set `E2E_USER_EMAIL` and `E2E_USER_PASSWORD` in `.env`. Do not commit `.env`. In GitHub, add repository Actions secrets with the same names.

The valid-login test is skipped when credentials are absent. Use only the public demo credentials documented by the application owner or a dedicated account you control.

## Environment switching

```bash
BASE_URL=https://practicesoftwaretesting.com \
API_URL=https://api.practicesoftwaretesting.com \
npx playwright test
```

## Debugging

```bash
npx playwright test --headed
npx playwright test --debug
npx playwright show-trace test-results/artifacts/<trace>.zip
```

## First-run checklist

- Confirm the application and API are reachable from your network.
- Open Swagger and verify endpoint paths and response schemas.
- Inspect the live DOM for the `data-test` attributes used by the Page Objects.
- Run `npm run typecheck` and `npm run lint`.
- Run API tests first, then UI smoke, then the complete suite.
- Review the HTML report and trace before pushing.
