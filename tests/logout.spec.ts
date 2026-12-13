import { test, expect } from '../utils/fixtures';
import { LoginPage } from '../pages/LoginPage';

test('Successful logout', async ({ inventoryPage, page }) => {
  const loginPage = new LoginPage(page);

  await expect(inventoryPage.list).toBeVisible();
  await inventoryPage.logout();
  await expect(page).toHaveURL('/');
  await expect(loginPage.loginButton).toBeVisible();

  await page.goto('/inventory.html');
  await expect(page).toHaveURL('/');
  await expect(loginPage.error).toContainText('logged in');
});