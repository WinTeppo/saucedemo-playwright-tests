import { test, expect } from '../utils/fixtures';
import { PRODUCT, PRODUCT_INFO, CHECKOUT_INFO, ERRORS } from '../utils/constants';

const { firstName, lastName, zip } = CHECKOUT_INFO;

test.describe('Checkout', () => {
  test('Checkout completes an order', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addToCart(PRODUCT);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo(firstName, lastName, zip);

    // Order overview shows the item and consistent amounts
    await expect(checkoutPage.summaryItems).toHaveCount(1);
    await expect(checkoutPage.subtotalLabel).toContainText(PRODUCT_INFO.price);
    const subtotal = await checkoutPage.amountOf(checkoutPage.subtotalLabel);
    const tax = await checkoutPage.amountOf(checkoutPage.taxLabel);
    const total = await checkoutPage.amountOf(checkoutPage.totalLabel);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  const missingFieldCases = [
    { field: 'first name', info: ['', lastName, zip], error: ERRORS.firstNameRequired },
    { field: 'last name', info: [firstName, '', zip], error: ERRORS.lastNameRequired },
    { field: 'postal code', info: [firstName, lastName, ''], error: ERRORS.postalCodeRequired },
  ];

  for (const { field, info, error } of missingFieldCases) {
    test(`Checkout shows error when ${field} is missing`, async ({ inventoryPage, cartPage, checkoutPage }) => {
      await inventoryPage.addToCart(PRODUCT);
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInfo(info[0], info[1], info[2]);
      await expect(checkoutPage.error).toHaveText(error);
    });
  }
});