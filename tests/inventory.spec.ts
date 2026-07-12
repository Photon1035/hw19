import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';

test.describe('SauceDemo — Каталог товарів', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.loginAs('standard_user', 'secret_sauce');
    });

    test('каталог відображає 6 товарів', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const count = await inventoryPage.getProductCount();

        expect(count).toBe(6);
    });

    test('картка товару містить назву та ціну', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const firstProduct = await inventoryPage.getFirstProduct();

        const name = await firstProduct.getName();
        const price = await firstProduct.getPrice();

        expect(name.length).toBeGreaterThan(0);
        expect(price).toMatch(/\$\d+\.\d{2}/);
    });

    test('додавання товару збільшує лічильник кошика', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const firstProduct = await inventoryPage.getFirstProduct();
        await firstProduct.addToCart();

        const badgeCount = await inventoryPage.cartIcon.getBadgeCount();
        expect(badgeCount).toBe('1');
    });
});
