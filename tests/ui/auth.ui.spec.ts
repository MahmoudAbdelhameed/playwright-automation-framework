import { test, expect } from '../../src/fixtures/test';
import { env } from '../../src/config/env';

test.describe('Authentication', () => {
  test('invalid credentials are rejected', async ({ page, loginPage }) => {
    await loginPage.openLogin();
    await loginPage.emailInput.fill('not-a-real-user@example.com');
    await loginPage.passwordInput.fill('InvalidPassword123!');
    await loginPage.submitButton.click();

    await expect(page).toHaveURL(/auth\/login|login/i);
    await expect(page.locator('body')).toContainText(/invalid|incorrect|failed|email or password/i);
  });

  test('configured customer can authenticate', async ({ page, loginPage }) => {
    test.skip(
      !env.userEmail || !env.userPassword,
      'Set E2E_USER_EMAIL and E2E_USER_PASSWORD to enable.',
    );
    await loginPage.openLogin();
    await loginPage.login(env.userEmail!, env.userPassword!);
    await expect(page.locator('body')).toContainText(/my account|sign out|logout|profile/i);
  });
});
