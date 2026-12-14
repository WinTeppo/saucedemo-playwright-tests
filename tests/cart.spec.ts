import { test, expect } from '../utils/fixtures';
import { PRODUCT, PRODUCT_INFO } from '../utils/constants';

test.describe('Cart', () => {
  test('Add item to cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(PRODUCT);

    // Button flips and badge updates
    await expect(inventoryPage.removeButton(PRODUCT)).toBeVisible();
    await expect(inventoryPage.addButton(PRODUCT)).toBeHidden();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Cart shows the right item
    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText([PRODUCT_INFO.name]);
    await expect(cartPage.itemPrices).toHaveText([PRODUCT_INFO.price]);
  });

  test('Remove item from cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(PRODUCT);
    await inventoryPage.openCart();
    await cartPage.remove(PRODUCT);
    await expect(cartPage.items).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('Remove item from inventory page', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(PRODUCT);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart(PRODUCT);
    await expect(inventoryPage.addButton(PRODUCT)).toBeVisible();
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
});