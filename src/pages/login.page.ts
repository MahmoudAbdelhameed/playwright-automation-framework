import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get emailInput(): Locator {
    return this.page.getByLabel(/email/i).or(this.page.locator('input[type="email"]')).first();
  }

  get passwordInput(): Locator {
    return this.page
      .getByLabel(/password/i)
      .or(this.page.locator('input[type="password"]'))
      .first();
  }

  get submitButton(): Locator {
    return this.page.getByTestId('login-submit');
  }

  async openLogin(): Promise<void> {
    await this.open('/auth/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
