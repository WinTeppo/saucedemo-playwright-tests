import { test, expect } from '../utils/fixtures';
import { PRODUCT } from '../utils/constants';

test('Add item to cart', async ({ inventoryPage, cartPage }) => {
  await inventoryPage.addToCart(PRODUCT);
  await expect(inventoryPage.cartBadge).toHaveText('1');
  await inventoryPage.openCart();
  await expect(cartPage.items).toHaveCount(1);
});

test('Remove item from cart', async ({ inventoryPage, cartPage }) => {
  await inventoryPage.addToCart(PRODUCT);
  await inventoryPage.openCart();
  await cartPage.remove(PRODUCT);
  await expect(cartPage.items).toHaveCount(0);
  await expect(inventoryPage.cartBadge).toBeHidden();
});