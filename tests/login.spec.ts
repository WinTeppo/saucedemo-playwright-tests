import { test, expect } from '../utils/fixtures';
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

  test('Error when both username and password are empty', async ({ loginPage, page }) => {
    await loginPage.login('', '');
    await expect(loginPage.error).toHaveText(ERRORS.usernameRequired);
    await expect(page).toHaveURL('/');
  });

  test('Successful login', async ({ loginPage, page }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('inventory-list')).toBeVisible();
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