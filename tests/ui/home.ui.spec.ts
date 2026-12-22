import { test, expect } from '../../src/fixtures/test';

test.describe('Home and navigation @smoke @cross-browser', () => {
  test('home page loads and exposes its primary content', async ({ page, homePage }) => {
    await homePage.open();
    await expect(page).toHaveTitle(/practice software testing|toolshop/i);
    await expect(homePage.main).toBeVisible();
    await expect(page.locator('body')).toContainText(/products|toolshop|tools/i);
  });

  test('sign-in navigation opens the authentication screen', async ({ page, homePage }) => {
    await homePage.open();
    await homePage.signInLink.click();
    await expect(page).toHaveURL(/auth\/login|login/i);
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });
});
