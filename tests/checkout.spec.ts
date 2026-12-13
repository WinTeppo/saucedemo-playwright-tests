import { test, expect } from '../utils/fixtures';
import { PRODUCT } from '../utils/constants';

test('Checkout completes an order', async ({ inventoryPage, cartPage, checkoutPage }) => {
  await inventoryPage.addToCart(PRODUCT);
  await inventoryPage.openCart();
  await cartPage.checkoutButton.click();
  await checkoutPage.fillInfo('Win', 'Tejuco', '4102');
  await checkoutPage.finish();
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});