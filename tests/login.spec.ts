import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test.describe('SauceDemo — Авторизація', () => {
    test('успішний логін із правильними даними', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.loginAs('standard_user', 'secret_sauce');

        await expect(page).toHaveURL(/inventory/);
    });

    test('відображається помилка при неправильному паролі', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.loginAs('standard_user', 'wrong_password');

        const isError = await loginPage.loginForm.isErrorVisible();
        expect(isError).toBe(true);
    });

    test('відображається помилка при порожніх полях', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.loginForm.submit();

        const errorText = await loginPage.loginForm.getErrorMessage();
        expect(errorText.length).toBeGreaterThan(0);
    });
});
