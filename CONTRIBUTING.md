# Contributing

- Keep tests independent and safe for the public shared environment.
- Add a coverage-matrix row for every new business scenario.
- Keep selectors in Page Objects; keep expected behavior in tests.
- Prefer semantic locators and avoid fixed waits.
- Add or update an ADR when a framework-level decision changes.
- Run `npm run check` before opening a pull request.
- Never commit `.env`, access tokens, or personal test credentials.
