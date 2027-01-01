# Test Cases Matrix

## UI E2E Test Cases (`tests/ui/`)

| ID | Module | Scenario | Type | Expected Result | Automated In |
|---|---|---|---|---|---|
| TC-UI-01 | Auth | Login with `standard_user` | Positive | Redirects to `/inventory.html`, shows 6 products | `auth.spec.ts` |
| TC-UI-02 | Auth | Login with `locked_out_user` | Negative | Error banner states user is locked out | `auth.spec.ts` |
| TC-UI-03 | Auth | Login with invalid username/password | Negative | Error banner states credentials do not match | `auth.spec.ts` |
| TC-UI-04 | Auth | Submit login with empty username | Boundary | Error banner displays `Username is required` | `auth.spec.ts` |
| TC-UI-05 | Auth | Submit login with empty password | Boundary | Error banner displays `Password is required` | `auth.spec.ts` |
| TC-UI-06 | Auth | Navigate directly to `/inventory.html` logged out | Security | Redirects to `/` with login-required error | `auth.spec.ts` |
| TC-UI-07 | Auth | Log out from sidebar menu | Positive | Returns to `/` and shows login button | `auth.spec.ts` |
| TC-UI-08 | Inventory | Sort products Z → A | Positive | Product names match reverse alphabetical order | `inventory.spec.ts` |
| TC-UI-09 | Inventory | Sort products price Low → High | Positive | Prices match ascending numeric order | `inventory.spec.ts` |
| TC-UI-10 | Inventory | Sort products price High → Low | Positive | Prices match descending numeric order | `inventory.spec.ts` |
| TC-UI-11 | Inventory | Open product detail page | Positive | URL has `id=`, title & price (`$29.99`) match | `inventory.spec.ts` |
| TC-UI-12 | Checkout | End-to-end 2-item purchase | Positive | `subtotal = $39.98`, `total = subtotal + tax`, order complete | `checkout.spec.ts` |
| TC-UI-13 | Cart | Remove 1 of 2 items from cart | Positive | Cart badge updates `2 → 1`, remaining item correct | `checkout.spec.ts` |
| TC-UI-14 | Checkout | Submit checkout form with missing fields | Negative | Validates First Name → Last Name → Postal Code in sequence | `checkout.spec.ts` |

## REST API Test Cases (`tests/api/`)

| ID | Endpoint | Scenario | Type | Expected Result | Automated In |
|---|---|---|---|---|---|
| TC-API-01 | `GET /ping` | Service healthcheck | Smoke | Status `201 Created` | `booking.spec.ts` |
| TC-API-02 | `POST /auth` | Create auth token with valid credentials | Positive | Status `200`, non-empty `token` string | `booking.spec.ts` |
| TC-API-03 | `POST /auth` | Authenticate with invalid credentials | Negative | Status `200`, no `token`, `reason: "Bad credentials"` | `booking.spec.ts` |
| TC-API-04 | `GET /booking` | List all bookings | Positive | Status `200`, non-empty array with `bookingid` | `booking.spec.ts` |
| TC-API-05 | `GET /booking/:id` | Fetch non-existent booking ID | Negative | Status `404 Not Found` | `booking.spec.ts` |
| TC-API-06 | `/booking` CRUD | `POST → GET → PUT (no auth 403) → PUT → PATCH → DELETE → GET (404)` | E2E / Security | Full lifecycle succeeds, unauthorized update blocked (`403`), deleted record returns `404` | `booking.spec.ts` |
