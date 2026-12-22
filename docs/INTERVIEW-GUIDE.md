# Senior SDET interview discussion guide

Use these as explanations, then open the source file and walk through the implementation.

## Explain the architecture in 60 seconds

"I use Playwright Test with strict TypeScript. Specs express behavior, Page Objects encapsulate UI selectors and user actions, and a thin API client wraps Playwright's APIRequestContext. Custom fixtures inject these dependencies with test-scoped lifecycle. Configuration is environment-driven. Chromium runs the full functional suite, while Firefox and WebKit run a tagged smoke subset. CI runs typecheck, lint, and the browser matrix, then publishes HTML/JUnit and failure evidence. Because the target is a shared public demo, default API coverage is read-only and mutating flows are deferred until test data isolation is available."

## Likely questions and strong answers

### Why use fixtures instead of constructing Page Objects in every test?

Fixtures centralize dependency construction and lifecycle. The test requests only what it needs, and Playwright manages setup/teardown. This avoids repeated `new PageObject(page)` boilerplate without introducing global mutable state.

### Why not put assertions in Page Objects?

Assertions express the test's expected behavior and belong in the spec. A Page Object should provide actions and access to page elements. Keeping the oracle in the test makes scenarios easier to read and prevents a page class from becoming a hidden test runner.

### What is the difference between a TypeScript interface and runtime validation?

An interface is erased at compile time. It cannot validate JSON received over HTTP. The response starts as `unknown`; a runtime guard checks the fields used by the test and narrows the type. For a full contract, use a pinned OpenAPI schema or a runtime schema library.

### Why use APIRequestContext?

It enables direct HTTP checks without browser UI overhead, supports setup where safe, and uses Playwright's reporting and test lifecycle. API tests should complement UI tests, not replace them: API success does not prove the browser workflow works.

### Why not use API calls to set up every UI test?

API setup can be faster, but it couples tests to backend contracts and can bypass the user journey. Use it when setup is not the behavior under test and when data creation/cleanup is safe. Keep at least a small number of true end-to-end flows.

### How do you prevent flaky tests?

Use semantic locators, auto-waiting, web-first assertions, isolated contexts, unique data where writes are unavoidable, and no fixed sleeps. Diagnose with traces. Retries are a diagnostic safety net in CI, not a substitute for fixing flakiness.

### What does parallel execution change?

Tests may run in any order and concurrently. Shared mutable data, global variables, and account collisions become risks. A test suite must be order-independent and isolate server-side data as well as browser state.

### Why run a browser matrix?

Browser engines differ in rendering, event handling, and platform integration. The matrix provides compatibility signal. Running the whole suite in every browser can be expensive, so the project runs critical tagged checks cross-browser and full functional coverage on Chromium.

### How would you add authenticated tests?

Use a dedicated non-production account and secrets. Prefer a setup project or API login only after verifying the auth contract and token storage mechanism. Save storage state securely, never commit it, and ensure tests do not mutate shared account data unpredictably.

### How would you scale the framework?

First establish stable test data and a pinned API contract. Then add domain-specific data builders, stronger schemas, test tagging, sharding, environment health checks, and reporting/flake metrics. Avoid adding abstraction before duplication or complexity justifies it.

### How do you triage a CI failure?

Inspect the report and trace. Determine whether the failure is a test assertion, locator mismatch, network/API error, app regression, environment outage, or data collision. Reproduce against the target, then classify and report with evidence. Do not immediately increase timeouts or retries.

## Source walkthrough order

1. `playwright.config.ts` — execution policy.
2. `src/config/env.ts` — environment boundary.
3. `src/fixtures/test.ts` — dependency injection.
4. `src/pages/home.page.ts` — UI encapsulation.
5. `src/api/toolshop-api.ts` — HTTP abstraction.
6. `src/api/contract.ts` — runtime type narrowing.
7. `tests/ui/home.ui.spec.ts` — readable behavior test.
8. `tests/api/catalog.api.spec.ts` — API contract smoke.
9. `.github/workflows/ci.yml` — delivery pipeline.
10. `docs/ADR-001-framework-architecture.md` — trade-offs.

## Practical exercises to prove understanding

- Add a product detail Page Object and test one stable product attribute.
- Add a negative API test for an invalid search query after verifying the endpoint contract.
- Replace the minimal product guard with a Zod schema and explain the trade-off.
- Add a setup project that creates authenticated storage state without committing secrets.
- Add a cart workflow using unique data and reliable cleanup in a disposable environment.
- Introduce an accessibility smoke check and explain why it belongs in a separate quality signal.
