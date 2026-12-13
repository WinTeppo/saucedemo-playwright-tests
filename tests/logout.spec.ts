import { test, expect } from '../utils/fixtures';
import { LoginPage } from '../pages/LoginPage';

test('Successful logout', async ({ inventoryPage, page }) => {
  await expect(inventoryPage.list).toBeVisible();
  await inventoryPage.logout();
  await expect(page).toHaveURL('/');
  await expect(new LoginPage(page).loginButton).toBeVisible();
});