import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');
  }

  async getItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async getItemNames(): Promise<string[]> {
    const items = await this.cartItems.all();
    return Promise.all(
      items.map((item) => item.locator('.inventory_item_name').innerText())
    );
  }

  async removeFirstItem(): Promise<void> {
    await this.cartItems.first().locator('button').click();
  }

  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
    await this.waitForLoad();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
    await this.waitForLoad();
  }

  async isEmpty(): Promise<boolean> {
    const count = await this.cartItems.count();
    return count === 0;
  }
}
