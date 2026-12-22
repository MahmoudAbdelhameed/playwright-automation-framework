import type { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}

  async open(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  get main(): Locator {
    return this.page.getByRole('main').or(this.page.locator('body')).first();
  }
}
