import { Page, Locator } from '@playwright/test';

export class SearchFormElement {
  private readonly input: Locator;

  constructor(page: Page) {
    this.input = page
      .locator('input[name="search"], input[type="search"], .search-form__input')
      .first();
  }

  async fill(query: string): Promise<void> {
    await this.input.clear();
    await this.input.fill(query);
  }

  async submit(): Promise<void> {
    await this.input.press('Enter');
  }

  async search(query: string): Promise<void> {
    await this.fill(query);
    await this.submit();
  }

  async getValue(): Promise<string> {
    return await this.input.inputValue();
  }

  async isVisible(): Promise<boolean> {
    return await this.input.isVisible();
  }
}
