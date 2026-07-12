import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SearchFormElement } from '../elements/SearchFormElement';
import { HeaderElement } from '../elements/HeaderElement';

export class HomePage extends BasePage {
  readonly searchForm: SearchFormElement;
  readonly header: HeaderElement;

  constructor(page: Page) {
    super(page);
    this.searchForm = new SearchFormElement(page);
    this.header = new HeaderElement(page);
  }

  async open(): Promise<void> {
    await this.navigate('/ua/');
    await this.page.waitForLoadState('load');
  }

  async searchFor(query: string): Promise<void> {
    const encoded = encodeURIComponent(query);
    await this.navigate(`/ua/search/?text=${encoded}`);
    await this.page.waitForLoadState('load');
  }
}
