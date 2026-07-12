import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';
import { ProductCardElement } from '../elements/product-card-element';
import { CartIconElement } from '../elements/cart-icon-element';

export class InventoryPage extends BasePage {
    public readonly cartIcon: CartIconElement;
    private readonly productItems: Locator;
    private readonly sortDropdown: Locator;

    public constructor(page: Page) {
        super(page);
        this.cartIcon = new CartIconElement(page);
        this.productItems = page.locator('.inventory_item');
        this.sortDropdown = page.locator('.product_sort_container');
    }

    public async getProductCards(): Promise<ProductCardElement[]> {
        const items = await this.productItems.all();
        return items.map((item) => new ProductCardElement(item));
    }

    public async getProductCount(): Promise<number> {
        return await this.productItems.count();
    }

    public async getFirstProduct(): Promise<ProductCardElement> {
        return new ProductCardElement(this.productItems.first());
    }

    public async sortBy(option: string): Promise<void> {
        await this.sortDropdown.selectOption(option);
    }

    public async goToCart(): Promise<void> {
        await this.cartIcon.click();
        await this.waitForLoad();
    }
}
