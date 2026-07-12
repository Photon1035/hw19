import { Page, Locator } from '@playwright/test';

export class LoginFormElement {
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly submitButton: Locator;
    private readonly errorMessage: Locator;

    public constructor(page: Page) {
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.submitButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    public async fillUsername(username: string): Promise<void> {
        await this.usernameInput.fill(username);
    }

    public async fillPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    public async submit(): Promise<void> {
        await this.submitButton.click();
    }

    public async login(username: string, password: string): Promise<void> {
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.submit();
    }

    public async getErrorMessage(): Promise<string> {
        return await this.errorMessage.innerText();
    }

    public async isErrorVisible(): Promise<boolean> {
        return await this.errorMessage.isVisible();
    }
}
