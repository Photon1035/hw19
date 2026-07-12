import { Page } from '@playwright/test';
import { BasePage } from './base-page';
import { LoginFormElement } from '../elements/login-form-element';

export class LoginPage extends BasePage {
    public readonly loginForm: LoginFormElement;

    public constructor(page: Page) {
        super(page);
        this.loginForm = new LoginFormElement(page);
    }

    public async open(): Promise<void> {
        await this.navigate('/');
        await this.waitForLoad();
    }

    public async loginAs(username: string, password: string): Promise<void> {
        await this.loginForm.login(username, password);
        await this.waitForLoad();
    }
}
