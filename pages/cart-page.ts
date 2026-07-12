import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class CartPage extends BasePage {
    private readonly cartItems: Locator;
    private readonly checkoutButton: Locator;
    private readonly continueShoppingButton: Locator;

    public constructor(page: Page) {
        super(page);
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
        this.continueShoppingButton = page.locator('#continue-shopping');
    }

    public async getItemCount(): Promise<number> {
        return await this.cartItems.count();
    }

    public async getItemNames(): Promise<string[]> {
        const items = await this.cartItems.all();
        return await Promise.all(
            items.map((item) => item.locator('.inventory_item_name').innerText())
        );
    }

    public async removeFirstItem(): Promise<void> {
        await this.cartItems.first().locator('button').click();
    }

    public async clickCheckout(): Promise<void> {
        await this.checkoutButton.click();
        await this.waitForLoad();
    }

    public async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
        await this.waitForLoad();
    }

    public async isEmpty(): Promise<boolean> {
        const count = await this.cartItems.count();
        return count === 0;
    }
}
