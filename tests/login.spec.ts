import { test, expect } from '../utils/fixtures';
import { USERS, ERRORS } from '../utils/constants';

test.describe('Login', () => {
  test('1. Username is required error', async ({ loginPage }) => {
    await loginPage.login('', USERS.standard.password);
    await expect(loginPage.error).toContainText(ERRORS.usernameRequired);
  });

  test('2. Password is required error', async ({ loginPage }) => {
    await loginPage.login(USERS.standard.username, '');
    await expect(loginPage.error).toContainText(ERRORS.passwordRequired);
  });

  test('3. Error when both username and password are empty', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.error).toContainText(ERRORS.usernameRequired);
  });

  test('4. Successful login', async ({ loginPage, page }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('inventory-list')).toBeVisible();
  });
});