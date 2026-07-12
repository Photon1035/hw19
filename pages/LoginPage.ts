import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginFormElement } from '../elements/LoginFormElement';

export class LoginPage extends BasePage {
  readonly loginForm: LoginFormElement;

  constructor(page: Page) {
    super(page);
    this.loginForm = new LoginFormElement(page);
  }

  async open(): Promise<void> {
    await this.navigate('/');
    await this.waitForLoad();
  }

  async loginAs(username: string, password: string): Promise<void> {
    await this.loginForm.login(username, password);
    await this.waitForLoad();
  }
}
