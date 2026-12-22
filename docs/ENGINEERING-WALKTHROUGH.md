# Engineering walkthrough: understand every layer

This guide explains the framework from the test author's point of view. Read it alongside the source files, not instead of them.

## 1. Execution lifecycle

1. `playwright.config.ts` is loaded.
2. `src/config/env.ts` reads and validates target URLs.
3. Playwright discovers `*.spec.ts` files under `tests/`.
4. The selected project determines browser, device settings, and grep filter.
5. For each test, Playwright creates an isolated browser context and page.
6. A test asks for fixtures (`homePage`, `api`, etc.). Playwright initializes only the requested fixtures.
7. The test performs an action and asserts an observable result.
8. On failure, Playwright retains configured trace, screenshot, and video evidence.
9. Reporters write terminal output, HTML, and JUnit XML.
10. CI uploads report and evidence artifacts.

## 2. Why TypeScript strict mode?

The framework has multiple boundaries: environment variables, HTTP JSON, browser locators, and test data. Strict TypeScript makes assumptions explicit.

- `strict`: enables strict null and type checking.
- `noUncheckedIndexedAccess`: array indexing can produce `undefined`, which reflects reality.
- `noImplicitReturns`: catches functions that accidentally omit a return path.
- `noImplicitOverride`: makes intentional method overrides visible.
- `unknown` is used for untrusted JSON. We do not use `any` to bypass validation.

Interview explanation: "The compiler protects our own code, but it cannot prove that an external API returns the shape we expect. That is why the API boundary uses `unknown` plus runtime guards."

## 3. Why Playwright Test?

Playwright Test provides a runner, assertions, fixtures, parallelization, browser projects, retries, and diagnostics. The same package also provides `APIRequestContext`, so UI and API tests can share one execution model.

Auto-waiting is not a reason to remove assertions. It means Playwright waits for the conditions built into actions and web-first assertions rather than relying on arbitrary sleeps.

## 4. Configuration decisions

### `baseURL`

Tests navigate using relative paths. Changing `BASE_URL` switches the target without editing test code.

### `testIdAttribute: 'data-test'`

Playwright's `getByTestId()` is configured to read the application's `data-test` convention. Use it only after confirming the exact attribute in the live DOM. Otherwise prefer role/label locators.

### Browser projects

Chromium runs the full functional suite. Firefox and WebKit run only `@cross-browser` tests. This balances broad compatibility signal with CI runtime. A project matrix is not a claim that every test is equally valuable on every browser.

### Retries

Retries are enabled only in CI. They provide a second signal for transient infrastructure issues and preserve traces. They must not be used to hide flaky tests. Track retry rate and fix the underlying cause.

### Parallelism

Playwright can run tests in parallel. Tests must not depend on shared mutable state. The public Toolshop is a shared demo, so this suite avoids data-mutating workflows by default.

## 5. Page Object Model

Example: `HomePage`.

A Page Object:

- owns selectors for a page or coherent UI component;
- exposes user-level actions such as `searchFor`;
- does not contain test-specific expected results;
- should not become a generic wrapper around every Playwright method.

Why? If a locator changes, one page object changes. The business assertion remains in the spec. This reduces duplication without hiding what the test verifies.

When not to use POM: a one-off static page with two simple assertions may be clearer directly in the test. Do not create a class for every URL by habit.

## 6. Custom fixtures

`src/fixtures/test.ts` extends Playwright's `test` object. It injects:

- `ToolshopApi`;
- `HomePage`;
- `ProductsPage`;
- `LoginPage`.

Fixtures are dependency injection for tests. They centralize construction and lifecycle without a global mutable service locator.

The test imports `test` and `expect` from this module. That is how it receives the extended fixture types.

## 7. API client and API contract checks

`ToolshopApi` is a thin client. It owns the API base URL and HTTP methods. It does not make business assertions.

`types.ts` describes the subset of fields consumed by tests. TypeScript interfaces are compile-time only; they do not validate JSON at runtime.

`contract.ts` receives `unknown` and checks the minimum shape the tests rely on. This is a deliberate lightweight contract check, not full OpenAPI conformance.

The next maturity step is to pin the OpenAPI JSON and generate types, or add Zod schemas for runtime validation. Do that when the API contract is stable and versioned.

## 8. Test isolation and data

Playwright's browser context isolation prevents cookies and local storage from leaking between tests. It does not isolate server-side data.

That distinction matters. A fresh browser context does not create a fresh customer, cart, or order in the backend. Shared demo data can be modified by other learners. For this reason:

- catalog GET requests are safe defaults;
- test accounts are supplied through secrets;
- authenticated scenarios are opt-in;
- destructive and purchase workflows are deferred until an isolated environment and cleanup strategy exist.

## 9. Diagnostics

- **Trace:** timeline, DOM snapshots, action log, network context.
- **Screenshot:** visual state at failure.
- **Video:** replay of the test.
- **HTML report:** local triage and grouped results.
- **JUnit XML:** machine-readable result for CI systems.

Use trace first. It is usually the richest artifact for explaining whether a failure came from a locator, navigation, API response, or application behavior.

## 10. What is intentionally not abstracted?

There is no giant `BaseTest`, generic repository layer, custom wait utility, or universal element wrapper. Playwright already provides strong primitives. Add a wrapper only when it captures a stable domain concept or removes meaningful duplication.

## 11. Important caveats in this version

- The search endpoint path and query parameter are candidates that must be checked against current Swagger.
- The `data-test="product-name"` hook must be checked against the live DOM.
- Login error text can change; confirm the actual validation message before fixing the oracle.
- No successful full checkout is claimed.
- No test execution result is claimed until you run the commands in `SETUP.md`.
