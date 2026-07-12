import { Page } from '@playwright/test';

export abstract class BasePage {
    protected readonly page: Page;

    protected constructor(page: Page) {
        this.page = page;
    }

    protected async navigate(path: string = '/'): Promise<void> {
        await this.page.goto(path);
    }

    public async getTitle(): Promise<string> {
        return await this.page.title();
    }

    protected async waitForLoad(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }
}
