import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  private readonly titleLocator: Locator;
  private readonly priceLocator: Locator;
  private readonly buyButton: Locator;

  constructor(page: Page) {
    super(page);
    this.titleLocator = page.locator('h1').first();
    this.priceLocator = page
      .locator('.product-prices__big, [class*="product-prices__big"], [class*="price__value"]')
      .first();
    this.buyButton = page.locator('button.buy-button, [class*="buy-button"]').first();
  }

  async waitForLoad(): Promise<void> {
    await this.page.waitForLoadState('load');
    await this.titleLocator.waitFor({ state: 'visible', timeout: 20000 });
  }

  async getTitle(): Promise<string> {
    return await this.titleLocator.innerText();
  }

  async getPrice(): Promise<string> {
    return await this.priceLocator.innerText();
  }

  async isBuyButtonVisible(): Promise<boolean> {
    return await this.buyButton.isVisible();
  }

  async isTitleVisible(): Promise<boolean> {
    return await this.titleLocator.isVisible();
  }
}
