import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';
import { CartPage } from '../pages/cart-page';

test.describe('SauceDemo — Кошик', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.loginAs('standard_user', 'secret_sauce');
    });

    test('доданий товар відображається у кошику', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const firstProduct = await inventoryPage.getFirstProduct();
        const productName = await firstProduct.getName();
        await firstProduct.addToCart();
        await inventoryPage.goToCart();

        const cartPage = new CartPage(page);
        const names = await cartPage.getItemNames();
        expect(names).toContain(productName);
    });

    test('видалення товару очищує кошик', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await (await inventoryPage.getFirstProduct()).addToCart();
        await inventoryPage.goToCart();

        const cartPage = new CartPage(page);
        await cartPage.removeFirstItem();

        const isEmpty = await cartPage.isEmpty();
        expect(isEmpty).toBe(true);
    });

    test('кнопка Checkout переходить на сторінку оформлення', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await (await inventoryPage.getFirstProduct()).addToCart();
        await inventoryPage.goToCart();

        const cartPage = new CartPage(page);
        await cartPage.clickCheckout();

        await expect(page).toHaveURL(/checkout/);
    });
});
