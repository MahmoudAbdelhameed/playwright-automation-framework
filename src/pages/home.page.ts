import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get signInLink(): Locator {
    return this.page.getByRole('link', { name: /sign in|login/i });
  }

  get searchInput(): Locator {
    return this.page
      .getByRole('searchbox')
      .or(this.page.getByRole('textbox', { name: /^search$/i }))
      .or(this.page.locator('input[placeholder*="Search" i]'))
      .first();
  }

  async searchFor(term: string): Promise<void> {
    await this.searchInput.fill(term);
    const searchButton = this.page.getByRole('button', { name: /^search$/i });
    if (await searchButton.count()) {
      await searchButton.click();
    } else {
      await this.searchInput.press('Enter');
    }
  }
}
