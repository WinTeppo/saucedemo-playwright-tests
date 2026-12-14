import { test, expect } from '../utils/fixtures';
import { InventoryPage } from '../pages/InventoryPage';
import { USERS, ERRORS } from '../utils/constants';

test.describe('Login', () => {
  test('Username is required error', async ({ loginPage, page }) => {
    await loginPage.login('', USERS.standard.password);
    await expect(loginPage.error).toHaveText(ERRORS.usernameRequired);
    await expect(page).toHaveURL('/');
  });

  test('Password is required error', async ({ loginPage, page }) => {
    await loginPage.login(USERS.standard.username, '');
    await expect(loginPage.error).toHaveText(ERRORS.passwordRequired);
    await expect(page).toHaveURL('/');
  });

  // SauceDemo validates the username first, so with both fields empty
  // the message is "Username is required".
  test('Error when both username and password are empty', async ({ loginPage, page }) => {
    await loginPage.login('', '');
    await expect(loginPage.error).toHaveText(ERRORS.usernameRequired);
    await expect(page).toHaveURL('/');
  });

  // Second reading of requirement 3: both fields filled, both wrong.
  test('Error when both username and password are invalid', async ({ loginPage, page }) => {
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);
    await expect(loginPage.error).toHaveText(ERRORS.invalidCredentials);
    await expect(page).toHaveURL('/');
  });

  test('Successful login', async ({ loginPage, page }) => {
    const inventoryPage = new InventoryPage(page);
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.list).toBeVisible();
  });

  test('Error with wrong password', async ({ loginPage, page }) => {
    await loginPage.login(USERS.standard.username, 'wrong_password');
    await expect(loginPage.error).toHaveText(ERRORS.invalidCredentials);
    await expect(page).toHaveURL('/');
  });

  test('Locked out user cannot log in', async ({ loginPage, page }) => {
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
    await expect(loginPage.error).toHaveText(ERRORS.lockedOut);
    await expect(page).toHaveURL('/');
  });
});