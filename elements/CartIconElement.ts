import { Page, Locator } from '@playwright/test';

export class CartIconElement {
  private readonly cartLink: Locator;
  private readonly badge: Locator;

  constructor(page: Page) {
    this.cartLink = page.locator('.shopping_cart_link');
    this.badge = page.locator('.shopping_cart_badge');
  }

  async click(): Promise<void> {
    await this.cartLink.click();
  }

  async getBadgeCount(): Promise<string> {
    return await this.badge.innerText();
  }

  async isBadgeVisible(): Promise<boolean> {
    return await this.badge.isVisible();
  }
}
