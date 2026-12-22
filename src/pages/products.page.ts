import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get productNames(): Locator {
    return this.page.getByTestId('product-name').or(this.page.getByRole('heading', { level: 5 }));
  }

  get productCards(): Locator {
    return this.page
      .locator('[data-test*="product"], article')
      .filter({ has: this.productNames.first() });
  }

  async openCatalog(): Promise<void> {
    await this.open('/');
    await this.main.waitFor({ state: 'visible' });
  }

  async search(term: string): Promise<void> {
    const input = this.page
      .getByRole('searchbox')
      .or(this.page.locator('input[placeholder*="Search" i]'))
      .first();
    await input.fill(term);
    const button = this.page.getByRole('button', { name: /^search$/i });
    if (await button.count()) await button.click();
    else await input.press('Enter');
  }
}
