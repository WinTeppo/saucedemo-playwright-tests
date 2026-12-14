# SauceDemo Playwright Tests

Automated UI tests for [SauceDemo](https://www.saucedemo.com/) built with **TypeScript** and **Playwright**, using the Page Object Model and custom fixtures.

## Prerequisites

- Node.js 18 or later (tested on v26.15.0)
- Git

## Setup

```bash
git clone https://github.com/WinTeppo/saucedemo-playwright-tests.git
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

| Test | File | Requirement |
|------|------|-------------|
| Username is required error | `login.spec.ts` | 1 |
| Password is required error | `login.spec.ts` | 2 |
| Error when both username and password are empty | `login.spec.ts` | 3 |
| Error when both username and password are invalid | `login.spec.ts` | 3 (alternate reading) |
| Successful login | `login.spec.ts` | 4 |
| Successful logout (also checks the session is gone) | `logout.spec.ts` | 5 |
| Error with wrong password | `login.spec.ts` | Extra |
| Locked out user cannot log in | `login.spec.ts` | Extra |
| Add item to cart (checks button, badge, item name and price) | `cart.spec.ts` | Stretch |
| Remove item from cart page | `cart.spec.ts` | Stretch |
| Remove item from inventory page | `cart.spec.ts` | Stretch |
| Checkout completes an order (checks total = subtotal + tax) | `checkout.spec.ts` | Stretch |
| Checkout shows error when first name is missing | `checkout.spec.ts` | Extra |
| Checkout shows error when last name is missing | `checkout.spec.ts` | Extra |
| Checkout shows error when postal code is missing | `checkout.spec.ts` | Extra |

## Project structure

```
tests/       Test specs (login, logout, cart, checkout)
pages/       Page objects: BasePage plus LoginPage, InventoryPage, CartPage, CheckoutPage
utils/       Constants (users, messages, test data) and custom fixtures
playwright.config.ts
tsconfig.json
```

## Design notes

- **Page Object Model:** every page class extends `BasePage` and keeps its own locators and actions, so selectors live in one place and specs contain no raw locators or clicks.
- **Fixtures:** `utils/fixtures.ts` provides page objects and a pre-logged-in `inventoryPage` that reuses the `loginPage` fixture, so every test is independent and starts from a known state.
- **Test data:** users, error messages, product details and checkout details live in `utils/constants.ts`, not in the specs.
- **Test IDs:** `testIdAttribute` is set to `data-test`, because SauceDemo uses `data-test` instead of Playwright's default `data-testid`.
- **Error messages:** login errors on SauceDemo carry an "Epic sadface:" prefix, and checkout errors do not. Assertions match the full message exactly.
- **Requirement 3 (both fields):** the requirement can be read two ways, so both are covered. With both fields empty, SauceDemo validates the username first and shows "Username is required". With both fields filled with invalid values, it shows "Username and password do not match any user in this service".
- **Checkout amounts:** the order overview test reads the subtotal, tax and total and asserts that total equals subtotal plus tax, instead of hard-coding a total.
- **Data-driven checks:** the three missing-field checkout validations run from one list of cases.
- **Parallel runs:** `fullyParallel` is enabled, and `forbidOnly` fails the run if a stray `test.only` is left in CI.
- **Artifacts:** traces, screenshots and video are kept only for failed tests.

## Deviations from the provided guide

- `moduleResolution` was removed from `tsconfig.json`, because the installed TypeScript version no longer supports it, and `"types": ["node"]` was added.
- `trace` is set to `retain-on-failure`, because `on-first-retry` never records anything when `retries` is `0`.
- The HTML reporter uses `open: 'never'`, so a failed run does not block the terminal.
- `utils/browser.ts` was not created, because Playwright manages the browser and nothing needed a custom helper.

## Results

All 15 tests pass on Chromium, Firefox and WebKit (45 runs in total).