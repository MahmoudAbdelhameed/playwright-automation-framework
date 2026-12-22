# API and UI reconnaissance record

**Inspection date:** 2026-12-23  
**Target:** Practice Software Testing / Toolshop Sprint 5

## Sources checked

- UI: https://practicesoftwaretesting.com/
- API Swagger: https://api.practicesoftwaretesting.com/api/documentation
- OpenAPI JSON link exposed by Swagger: https://api.practicesoftwaretesting.com/docs?api-docs.json
- Official source: https://github.com/testsmith-io/practice-software-testing

## Verified at reconnaissance level

- The current public UI identifies itself as Toolshop / Practice Software Testing v5.
- The official repository documents the current stack as Angular 20, Laravel 12, PHP 8.3, MariaDB 10.6.
- Swagger identifies the API as Toolshop REST API 5.0.0 and OpenAPI 3.2.
- Swagger exposes resource groups including Brand, Cart, Category, Contact, Favorite, Image, Invoice, Payment, Postcode, Product, Product Spec, Report, Stream, TOTP, and User.
- The official repository lists hosted UI/API pairs for Sprint 1 through Sprint 5 and a separate bug-injected environment.

## Not yet verified by live browser execution

This execution environment could not resolve external DNS through the local runtime, so it was not possible to launch Chromium and inspect the live DOM or execute API requests directly. The web-accessible Swagger page did not expose its full operation list in readable page text.

Therefore, endpoint paths in `src/api/endpoints.ts` and UI selectors in `src/pages/` are **implementation candidates**, not claims of a completed live contract audit. In particular, confirm `GET /products/search?q=...`, product response shape, and the `data-test="product-name"` locator against the live OpenAPI JSON and DOM before treating the suite as green.

## Verification commands for the maintainer

```bash
# Download and inspect the published OpenAPI JSON
curl -fsSL 'https://api.practicesoftwaretesting.com/docs?api-docs.json' -o docs/openapi.json

# Search endpoint paths in the spec
grep -nE '"/(products|categories|users)' docs/openapi.json

# Inspect app selectors with Playwright Inspector
npx playwright test tests/ui/catalog.ui.spec.ts --headed --debug
```

Commit the OpenAPI document only if the API license/terms and repository policy permit it. Otherwise link to the canonical Swagger endpoint and record the inspection date.
