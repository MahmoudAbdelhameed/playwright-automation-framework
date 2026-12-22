import { test, expect } from '../../src/fixtures/test';

test.describe('Product catalogue', () => {
  test('catalogue displays product content', async ({ page, productsPage }) => {
    await productsPage.openCatalog();
    await expect(productsPage.main).toBeVisible();
    await expect(page.locator('body')).toContainText(/products/i);
    // data-test is the app's documented testing-attribute convention. If this
    // selector changes, update it only after inspecting the live DOM.
    await expect(productsPage.productNames.first()).toBeVisible();
  });

  test('search input accepts a product query', async ({ homePage }) => {
    await homePage.open();
    await homePage.searchInput.fill('hammer');
    await expect(homePage.searchInput).toHaveValue('hammer');
  });
});
