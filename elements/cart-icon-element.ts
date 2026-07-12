import { Page, Locator } from '@playwright/test';

export class CartIconElement {
    private readonly cartLink: Locator;
    private readonly badge: Locator;

    public constructor(page: Page) {
        this.cartLink = page.locator('.shopping_cart_link');
        this.badge = page.locator('.shopping_cart_badge');
    }

    public async click(): Promise<void> {
        await this.cartLink.click();
    }

    public async getBadgeCount(): Promise<string> {
        return await this.badge.innerText();
    }

    public async isBadgeVisible(): Promise<boolean> {
        return await this.badge.isVisible();
    }
}
