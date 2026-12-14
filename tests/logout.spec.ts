import { test, expect } from '../utils/fixtures';
import { ERRORS } from '../utils/constants';

test('Successful logout', async ({ inventoryPage, loginPage, page }) => {
  await expect(inventoryPage.list).toBeVisible();

  await inventoryPage.logout();
  await expect(page).toHaveURL('/');
  await expect(loginPage.loginButton).toBeVisible();

  // The session is really gone: protected page is blocked
  await page.goto('/inventory.html');
  await expect(page).toHaveURL('/');
  await expect(loginPage.error).toHaveText(ERRORS.notLoggedIn);
});