# SauceDemo Playwright Tests

Automated UI tests for [SauceDemo](https://www.saucedemo.com/) built with **TypeScript** and **Playwright**, using the Page Object Model and custom fixtures.

## Prerequisites

- Node.js 18 or later
- Git

## Setup

```bash
git clone <your-repo-url>
cd saucedemo-playwright-tests
npm install
npx playwright install
```

## Running the tests

| Command | What it does |
|---------|--------------|
| `npm test` | Runs all tests on Chromium, Firefox and WebKit |
| `npm run test:chromium` | Runs all tests on Chromium only |
| `npm run test:debug` | Opens the Playwright Inspector |
| `npm run report` | Opens the HTML report |

## Test coverage

| Test | File | Description |
|------|------|-------------|
| Username is required error | `login.spec.ts` | Error shown when username is empty |
| Password is required error | `login.spec.ts` | Error shown when password is empty |
| Error when both fields are empty | `login.spec.ts` | Error shown when both fields are empty |
| Successful login | `login.spec.ts` | Valid user reaches the inventory page |
| Successful logout | `logout.spec.ts` | Logged-in user can log out |
| Add item to cart | `cart.spec.ts` | Cart badge and cart contents update |
| Remove item from cart | `cart.spec.ts` | Item is removed and badge disappears |
| Checkout completes an order | `checkout.spec.ts` | Full purchase flow to confirmation |

## Project structure

```
tests/       Test specs
pages/       Page objects (LoginPage, InventoryPage, CartPage, CheckoutPage)
utils/       Constants and custom fixtures
playwright.config.ts
tsconfig.json
```

## Design notes

- **Page Object Model:** each page has its own class, so selectors live in one place.
- **Fixtures:** `utils/fixtures.ts` provides pages and a pre-logged-in session, so every test is independent.
- **Test IDs:** `testIdAttribute` is set to `data-test` in the config, because SauceDemo uses `data-test` instead of Playwright's default `data-testid`.
- **Both fields empty:** SauceDemo validates the username first, so this test asserts "Username is required".
- **Traces, screenshots and video** are kept only for failed tests.

## Results

All 8 tests pass on Chromium, Firefox and WebKit (24 runs in total).