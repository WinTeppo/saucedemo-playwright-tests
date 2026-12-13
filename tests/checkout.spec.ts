import { test, expect } from '../utils/fixtures';
import { PRODUCT, CHECKOUT_INFO, ERRORS } from '../utils/constants';

test.describe('Checkout', () => {
  test('Checkout completes an order', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addToCart(PRODUCT);
    await inventoryPage.openCart();
    await cartPage.checkoutButton.click();
    await checkoutPage.fillInfo(CHECKOUT_INFO.firstName, CHECKOUT_INFO.lastName, CHECKOUT_INFO.zip);

    // Order overview shows the item and a total
    await expect(checkoutPage.summaryItems).toHaveCount(1);
    await expect(checkoutPage.totalLabel).toContainText('Total:');

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('Checkout shows error when first name is missing', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addToCart(PRODUCT);
    await inventoryPage.openCart();
    await cartPage.checkoutButton.click();
    await checkoutPage.fillInfo('', CHECKOUT_INFO.lastName, CHECKOUT_INFO.zip);
    await expect(checkoutPage.error).toHaveText(ERRORS.firstNameRequired);
  });
});