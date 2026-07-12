import { Locator } from '@playwright/test';

export class ProductCardElement {
    private readonly card: Locator;
    private readonly nameLocator: Locator;
    private readonly priceLocator: Locator;
    private readonly addToCartButton: Locator;

    public constructor(card: Locator) {
        this.card = card;
        this.nameLocator = card.locator('.inventory_item_name');
        this.priceLocator = card.locator('.inventory_item_price');
        this.addToCartButton = card.locator('button');
    }

    public async getName(): Promise<string> {
        return await this.nameLocator.innerText();
    }

    public async getPrice(): Promise<string> {
        return await this.priceLocator.innerText();
    }

    public async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    public async isVisible(): Promise<boolean> {
        return await this.card.isVisible();
    }
}
