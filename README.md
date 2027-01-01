# QA E2E & API Automation Suite (Playwright + TypeScript)

End-to-end automated testing portfolio project covering **UI E2E testing**, **REST API CRUD testing**, **Page Object Model (POM)**, **Postman collection**, **QA documentation**, and **GitHub Actions CI**.

- **UI Target:** [SauceDemo](https://www.saucedemo.com) (E-commerce flow)
- **API Target:** [Restful-Booker](https://restful-booker.herokuapp.com) (Booking REST API)
- **Total Automated Tests:** **20 tests** (14 UI E2E + 6 API CRUD/Security)

## Latest Local Test Run (Verified · 2027-01-01)

| Suite | Target | Tests | Result | Total Time |
|---|---|---|---|---|
| **TypeScript Check** (`npm run typecheck`) | `strict: true` | All files | **0 errors** | — |
| **UI E2E** (`tests/ui/`) | SauceDemo (Chromium) | 14 | **14 / 14 passed** | ~8.5s (combined) |
| **REST API** (`tests/api/`) | Restful-Booker | 6 | **6 / 6 passed** | ~8.5s (combined) |
| **Dependency Audit** (`npm install`) | npm | 7 pkgs | **0 vulnerabilities** | — |

## Project Structure

```text
├── .github/workflows/qa.yml                 # CI pipeline + HTML report artifact upload
├── pages/                                   # Page Object Model classes
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/                                # Centralized test data & payloads
│   ├── testData.ts
│   └── bookingData.ts
├── tests/
│   ├── ui/                                  # 14 UI E2E tests (auth, sorting, cart, checkout)
│   └── api/                                 # 6 API tests (healthcheck, auth, CRUD, 403/404)
├── postman/
│   └── restful-booker.postman_collection.json
├── docs/                                    # Real-world QA artifacts
│   ├── TEST_PLAN.md
│   ├── TEST_CASES.md
│   └── BUG_REPORT_SAMPLE.md
├── playwright.config.ts
└── tsconfig.json
```

## Key Highlights
- **Page Object Model (POM)** separating locators and reusable flows from test assertions
- **Strict TypeScript** (`npm run typecheck`) with zero `any` shortcuts
- **Positive, Negative, Boundary & Security coverage** (auth errors, empty field validation, unauthenticated route guard, unauthorized `403` update, `404` lookup)
- **Self-cleaning API CRUD test** (`POST → GET → PUT (403) → PUT → PATCH → DELETE → GET (404)`) so shared demo state stays clean
- **Companion Postman collection** (`postman/restful-booker.postman_collection.json`) with automated test scripts and variable chaining
- **GitHub Actions CI** running type-checks, UI/API suites, and uploading Playwright HTML reports on every push/PR

## Quick Start

```bash
# Install dependencies & Chromium browser
npm ci
npx playwright install chromium

# Run full suite (UI + API)
npm test

# Run individually
npm run test:ui       # SauceDemo UI E2E (Chromium)
npm run test:api      # Restful-Booker REST API
npm run test:headed   # Watch browser execution
npm run typecheck     # TypeScript strict check

# Open HTML report
npm run report
```

## QA Documentation
- [Test Plan](docs/TEST_PLAN.md)
- [Test Cases Matrix](docs/TEST_CASES.md)
- [Sample Bug Report (Jira Format)](docs/BUG_REPORT_SAMPLE.md)

## Author
**Teeranat Srikaew** — B.Eng. Computer Engineering · [GitHub](https://github.com/ndodth) · `teeranatsrikaew28@gmail.com`
