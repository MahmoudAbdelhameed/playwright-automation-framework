# Test Strategy

## Scope

The suite targets the current public Sprint 5 Toolshop UI and API.

| Layer             | Scope                                            | Current automation                                                        |
| ----------------- | ------------------------------------------------ | ------------------------------------------------------------------------- |
| UI smoke          | Homepage, primary navigation, sign-in navigation | Implemented                                                               |
| UI catalogue      | Product content and search input interaction     | Implemented; selectors require live DOM confirmation                      |
| UI authentication | Invalid login; optional valid login via secrets  | Implemented; live message behavior requires confirmation                  |
| API catalogue     | Products, categories, product search             | Implemented as read-only checks; search route must be verified in Swagger |
| Cross-browser     | Homepage and responsive smoke                    | Tagged Chromium/Firefox/WebKit                                            |
| Checkout/order    | Full purchase journey                            | Deliberately deferred pending isolated data and verified flow             |
| Admin             | User/product administration                      | Out of current scope                                                      |

## Risk-based priorities

1. **P0:** Application availability, homepage rendering, product catalogue API.
2. **P1:** Product search, authentication, cart and checkout.
3. **P2:** Profile, favorites, invoices, contact form.
4. **P3:** Admin workflows and secondary UI states.

## Oracle strategy

Assertions use observable behavior: HTTP status, response shape, visible content, URL changes, and accessible controls. Avoid asserting volatile product counts, exact prices, or backend data that other demo users can change.

## Test classification

- `@smoke`: fast, critical-path checks.
- `@cross-browser`: tests suitable for Chromium, Firefox, and WebKit.
- Unmarked UI tests run on Chromium by default.
- API tests are browser-independent but run under the Playwright project model.

## Failure triage

1. Open the trace and inspect the last successful action.
2. Inspect failed locator details and screenshot.
3. Inspect API request/response if the test is API-assisted.
4. Reproduce manually against the live target.
5. Classify as product defect, environment issue, test-data issue, or automation defect.
6. Add a regression test only after the expected behavior is established.
