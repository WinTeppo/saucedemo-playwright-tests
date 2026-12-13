import { test, expect } from '../utils/fixtures';
import { USERS, ERRORS } from '../utils/constants';

test.describe('Login', () => {
  test('Username is required error', async ({ loginPage }) => {
    await loginPage.login('', USERS.standard.password);
    await expect(loginPage.error).toContainText(ERRORS.usernameRequired);
  });

  test('Password is required error', async ({ loginPage }) => {
    await loginPage.login(USERS.standard.username, '');
    await expect(loginPage.error).toContainText(ERRORS.passwordRequired);
  });

  test('Error when both username and password are empty', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.error).toContainText(ERRORS.usernameRequired);
  });

  test('Successful login', async ({ loginPage, page }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('inventory-list')).toBeVisible();
  });
});