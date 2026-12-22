# ADR-001: TypeScript + Playwright test architecture

- **Status:** Accepted
- **Date:** 2026-12-23
- **Decision owners:** Portfolio project author

## Context

The target is a public Angular e-commerce application backed by a REST API. The portfolio must demonstrate maintainable UI automation, API validation, typed design, cross-browser execution, CI, and the ability to explain engineering trade-offs. The target is shared and outside our control.

## Decision

Use Playwright Test with TypeScript and the following structure:

- Playwright Test is both runner and browser/API automation library.
- Page Objects encapsulate repeated page selectors and user actions.
- Custom fixtures compose the API client and page objects.
- API calls use Playwright's `APIRequestContext`.
- Endpoint paths and API types are centralized.
- Lightweight runtime guards validate only the response fields consumed by tests.
- Chromium is the primary functional browser; Firefox and WebKit run tagged cross-browser smoke tests.
- GitHub Actions runs quality checks and a browser matrix.
- Traces, screenshots, videos, HTML reports, and JUnit XML are retained as CI artifacts.

## Options considered

### Selenium + WebDriver

Rejected for this project because Playwright provides auto-waiting, browser-context isolation, tracing, and integrated API testing with less framework plumbing. Selenium remains valuable where a company has an established WebDriver grid or language-specific ecosystem.

### Cypress

Rejected because the goal includes demonstrating Playwright-specific architecture and APIRequestContext usage. Cypress is still a valid tool; this is a deliberate portfolio scope decision, not a claim that one tool is universally superior.

### One giant BasePage / generic framework layer

Rejected. Excessive abstraction hides the browser behavior and makes debugging harder. Shared abstractions are introduced only for stable, repeated responsibilities.

### API mutations for test setup

Deferred. The public target is shared, so creating users, orders, or cart state can pollute data and cause collisions. Read-only API coverage is safe to run in CI. Mutating flows should target an isolated environment or use unique data plus cleanup.

### Full schema library

Deferred. A partial hand-written runtime guard is enough for the fields this starter consumes. When the team pins the OpenAPI document, generated types or Zod schemas can provide stronger contract validation.

## Consequences

### Positive

- Strong TypeScript compiler checks.
- Low ceremony for UI and API tests.
- Test-scoped isolation.
- Built-in diagnostics and CI integration.
- Clear responsibility boundaries that are explainable in an interview.

### Trade-offs

- Page Objects can become bloated if they absorb assertions or business workflows.
- Public-site tests remain vulnerable to uptime and data changes.
- Lightweight guards do not validate the full API schema.
- Browser matrix increases CI runtime and maintenance.

## Revisit when

- A stable staging environment is available.
- The OpenAPI specification is versioned in the repository.
- More authenticated workflows are required.
- The suite becomes large enough to justify domain services, test data builders, or sharding.
