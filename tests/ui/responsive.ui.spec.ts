import { test, expect } from '../../src/fixtures/test';

test('home page remains usable at a mobile viewport @cross-browser', async ({ page, homePage }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await homePage.open();
  await expect(homePage.main).toBeVisible();
  await expect(page.locator('body')).toContainText(/products|toolshop|tools/i);
});
