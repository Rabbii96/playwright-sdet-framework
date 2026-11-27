# playwright-sdet-framework

[![Playwright tests](https://github.com/Rabbii96/playwright-sdet-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/Rabbii96/playwright-sdet-framework/actions/workflows/playwright.yml)
[![Latest report](https://img.shields.io/badge/report-GitHub%20Pages-2ea44f)](https://rabbii96.github.io/playwright-sdet-framework/)

A UI + API test automation framework in **Playwright + TypeScript**, built the way I'd set one up
on a real team: Page Object Model, custom fixtures, data-driven tests, business-rule assertions,
cross-browser CI, nightly runs and a public HTML report.

| | |
|---|---|
| UI under test | [saucedemo.com](https://www.saucedemo.com) (public demo shop) |
| API under test | [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com) |
| Tests | 31 (12 UI × Chromium + Firefox, 7 API) |
| CI | GitHub Actions matrix (chromium / firefox / api), nightly schedule, report on GitHub Pages |

## What's worth looking at

- **Fixtures instead of setup code** — `fixtures/pages.ts` gives tests ready page objects and a
  `loggedIn` fixture, so a checkout test never repeats login steps.
- **Data-driven negative tests** — `data/users.ts` holds the invalid-login table; one test is
  generated per row with a readable name.
- **Assert the business rule, not the page** — the checkout test recomputes subtotal, 8% tax and
  total from product prices and compares them with what the UI shows.
- **API tests check data, not just status** — runtime shape checks, unique ids, filter correctness,
  `PATCH` semantics, 404 body and a response-time budget.
- **Stable locators** — `getByTestId` with `testIdAttribute: 'data-test'`; no CSS chains or XPath.
- **CI hygiene** — `forbidOnly` in CI, retries only in CI (flaky tests surface as *flaky*),
  traces on first retry, video/screenshots on failure, JUnit XML for other tools, typecheck step.

## Structure

```
pages/             Page objects (Login, Inventory, Cart, Checkout)
fixtures/pages.ts  Custom fixtures incl. a logged-in state
data/users.ts      Test data and expected values
tests/ui/          login, inventory (sorting, cart), checkout (E2E + validation)
tests/api/         posts API: CRUD, filters, schema, negative, performance budget
.github/workflows/ matrix CI + GitHub Pages report
```

## Run it

```bash
npm ci
npx playwright install chromium firefox
npm test              # everything
npm run test:smoke    # @smoke tagged only
npm run test:api      # API only
npm run report        # open the HTML report
```

## Next steps I'd add on a real project

Visual comparisons for key pages, auth state reuse via `storageState`, contract tests against an
OpenAPI spec, and test sharding once the suite passes a few minutes.

---

By [Fazle Rabbi](https://www.linkedin.com/in/frabbii/) — SDET & DevOps engineer.
Written with AI assistance (Claude Code); every test reviewed and run before commit.
