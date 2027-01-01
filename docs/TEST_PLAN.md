# Test Plan — SauceDemo UI & Restful-Booker API

## 1. Objective
Validate core user journeys on the **SauceDemo** e-commerce web application (UI E2E) and the full CRUD + auth contract of the **Restful-Booker** REST API using Playwright with TypeScript.

## 2. Scope

### In Scope
- **UI (SauceDemo — `https://www.saucedemo.com`)**
  - Authentication: valid login, locked-out user, invalid credentials, empty required fields, route protection, logout
  - Inventory: product sorting (`Z–A`, `Price Low–High`, `Price High–Low`) and product detail navigation
  - Cart & Checkout: add/remove items, cart badge count, form validation, subtotal + tax = total calculation, order completion
- **API (Restful-Booker — `https://restful-booker.herokuapp.com`)**
  - Healthcheck (`/ping`)
  - Authentication token generation & invalid credentials handling (`/auth`)
  - Full CRUD lifecycle (`POST`, `GET`, `PUT`, `PATCH`, `DELETE`) on `/booking`
  - Negative authorization (`403` without token) & non-existent record (`404`)

### Out of Scope
- Payment gateway settlement & email confirmation (mocked by demo sites)
- High-volume load/stress testing (targeted separately via k6/JMeter if needed)
- Cross-browser Safari/Firefox runs in CI (kept to Chromium for fast feedback; configurable in `playwright.config.ts`)

## 3. Test Approach & Architecture
- **Framework:** Playwright Test (`@playwright/test`) + TypeScript (`strict: true`)
- **Pattern:** Page Object Model (`pages/`) separating selectors and actions from assertions
- **Data Management:** Centralized fixtures (`fixtures/`) with environment variable overrides
- **Reporting & Evidence:** HTML report, `list` console output, screenshots and video retained on failure, trace on first retry

## 4. Environments
| Layer | Target URL | Runner |
|---|---|---|
| UI E2E | `https://www.saucedemo.com` | Chromium (Desktop Chrome preset) |
| REST API | `https://restful-booker.herokuapp.com` | Playwright `APIRequestContext` + Postman Collection |
| CI/CD | GitHub Actions (`ubuntu-latest`, Node 22) | Automatic on push/PR to `main` |

## 5. Entry & Exit Criteria
- **Entry:** Demo environments reachable (`HTTP 200`/`201`), dependencies installed, `npm run typecheck` passes with zero errors.
- **Exit:** 100% of planned tests executed, 0 unexpected failures, HTML report generated and uploaded as CI artifact.

## 6. Risks & Mitigations
| Risk | Impact | Mitigation |
|---|---|---|
| Shared public API data mutated by other users | Flaky test failures | CRUD test creates its own booking ID and deletes it before finishing |
| Temporary latency on public Heroku dyno | Timeout failure | `retries: 2` enabled on CI with 30s test timeout |
| `PUT`/`DELETE` returning unexpected non-standard status | False failure | Asserted against documented Restful-Booker behavior (`DELETE` returns `201 Created`) |
