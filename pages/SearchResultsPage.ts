import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductCardElement } from '../elements/ProductCardElement';
import { SearchFormElement } from '../elements/SearchFormElement';

export class SearchResultsPage extends BasePage {
  readonly searchForm: SearchFormElement;
  private readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    this.searchForm = new SearchFormElement(page);
    this.productCards = page.locator('rz-goods-tile, .goods-tile');
  }

  async waitForResults(): Promise<void> {
    await this.page.waitForLoadState('load');
    await this.productCards.first().waitFor({ state: 'visible', timeout: 20000 });
  }

  async getProductCards(): Promise<ProductCardElement[]> {
    const cards = await this.productCards.all();
    return cards.map((card) => new ProductCardElement(card));
  }

  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  async getFirstProduct(): Promise<ProductCardElement> {
    return new ProductCardElement(this.productCards.first());
  }

  async hasResults(): Promise<boolean> {
    const count = await this.productCards.count();
    return count > 0;
  }

  async getCurrentSearchQuery(): Promise<string> {
    return await this.searchForm.getValue();
  }
}
