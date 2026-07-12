import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductCardElement } from '../elements/ProductCardElement';
import { CartIconElement } from '../elements/CartIconElement';

export class InventoryPage extends BasePage {
  readonly cartIcon: CartIconElement;
  private readonly productItems: Locator;
  private readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.cartIcon = new CartIconElement(page);
    this.productItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('.product_sort_container');
  }

  async getProductCards(): Promise<ProductCardElement[]> {
    const items = await this.productItems.all();
    return items.map((item) => new ProductCardElement(item));
  }

  async getProductCount(): Promise<number> {
    return await this.productItems.count();
  }

  async getFirstProduct(): Promise<ProductCardElement> {
    return new ProductCardElement(this.productItems.first());
  }

  async sortBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async goToCart(): Promise<void> {
    await this.cartIcon.click();
    await this.waitForLoad();
  }
}
