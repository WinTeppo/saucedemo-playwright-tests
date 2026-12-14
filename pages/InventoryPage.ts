import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly list: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.list = page.getByTestId('inventory-list');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  addButton(product: string): Locator {
    return this.page.getByTestId(`add-to-cart-${product}`);
  }

  removeButton(product: string): Locator {
    return this.page.getByTestId(`remove-${product}`);
  }

  async addToCart(product: string) {
    await this.addButton(product).click();
  }

  async removeFromCart(product: string) {
    await this.removeButton(product).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.page.getByRole('button', { name: 'Open Menu' }).click();
    await this.page.getByTestId('logout-sidebar-link').click();
  }
}