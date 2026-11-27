# APIAutomation-Playwright

REST API test automation with Playwright and TypeScript: auth and full CRUD booking tests (GET, POST, PUT, PATCH, DELETE) against [Restful-Booker](https://restful-booker.herokuapp.com), using API Objects and custom fixtures.

## Prerequisites

- **Node.js** 20 or later (`node -v`)

No browser download is needed for the API tests; they use Playwright's `request` context only.

## Setup

```bash
git clone https://github.com/semanurkizil/APIAutomation-Playwright.git
cd APIAutomation-Playwright
npm install
```

## Running the tests

```bash
npm run test:api                    # run all API tests
npx playwright show-report          # open the HTML report of the last run
```

Run a single file or test:

```bash
npx playwright test --project=api tests/spec/auth.spec.ts
npx playwright test --project=api -g "without auth returns 403"
```

Always pass `--project=api` (the `test:api` script does this). A plain `npx playwright test` also runs the browser projects, which only contain Playwright's generated sample test (`tests/example.spec.ts`) and need `npx playwright install` first.

## What is tested

| Spec | Endpoint | Covers |
|---|---|---|
| `health.spec.ts` | `GET /ping` | API is up |
| `auth.spec.ts` | `POST /auth` | Valid login returns a token; wrong password, unknown user and empty body return "Bad credentials" |
| `booking-get.spec.ts` | `GET /booking`, `GET /booking/:id` | List of ids, filtering by name, booking details and field types, 404 for unknown or non-numeric ids |
| `booking-create.spec.ts` | `POST /booking` | Booking is created and echoed back, optional fields, `depositpaid: false`, 500 for missing fields or empty body |
| `booking-update.spec.ts` | `PUT`, `PATCH /booking/:id` | Full and partial updates with token cookie and Basic auth, 403 without auth or with an invalid token |
| `booking-delete.spec.ts` | `DELETE /booking/:id` | Delete with token cookie and Basic auth, 403 without auth, 405 for a non-existent booking |

Some expected status codes reflect Restful-Booker's actual (intentionally quirky) behaviour, e.g. `201` for `/ping`, `500` for invalid input and `405` for deleting a missing booking.

## Project structure

```
tests/
├── page/              # API Objects: one class per resource
│   ├── BaseApi.ts     #   shared auth header logic (token cookie / Basic / none)
│   ├── AuthApi.ts     #   POST /auth, GET /ping
│   └── BookingApi.ts  #   CRUD on /booking
├── spec/              # Test specs (run by the "api" project)
├── support/
│   ├── fixtures.ts    # Custom fixtures injected into tests
│   └── data.ts        # Types, admin credentials, booking factory
└── example.spec.ts    # Playwright's generated browser sample (not part of the API suite)
playwright.config.ts   # "api" project: base URL and JSON headers
```

### Fixtures

Tests receive their API Objects and test data as fixtures from `tests/support/fixtures.ts` instead of creating them:

| Fixture | What it provides |
|---|---|
| `authApi` | `AuthApi` instance |
| `token` | Admin token fetched from `POST /auth` |
| `bookingApi` | `BookingApi` that sends the admin token by default |
| `createdBooking` | A fresh booking created before the test and deleted after it |

```ts
test('returns the booking details', async ({ bookingApi, createdBooking }) => { ... });
```

Because Restful-Booker is a shared public API, `newBooking()` in `data.ts` adds a random suffix to names so parallel test runs don't collide.

## Test data

The admin account (`admin` / `password123`) is Restful-Booker's public demo login, not a real credential. The API resets its data periodically, so tests always create the bookings they need instead of relying on existing ones.
