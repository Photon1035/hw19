import { Page, Locator } from '@playwright/test';

export class HeaderElement {
  private readonly logo: Locator;
  private readonly searchForm: Locator;

  constructor(page: Page) {
    this.logo = page.locator('[class*="logo"]').first();
    this.searchForm = page.locator('.search-form, rz-search');
  }

  async clickLogo(): Promise<void> {
    await this.logo.click();
  }

  async isLogoVisible(): Promise<boolean> {
    return await this.logo.isVisible();
  }

  async isSearchFormVisible(): Promise<boolean> {
    return await this.searchForm.isVisible();
  }
}
