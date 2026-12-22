import { test as base, expect } from '@playwright/test';
import { ToolshopApi } from '../api/toolshop-api';
import { HomePage } from '../pages/home.page';
import { ProductsPage } from '../pages/products.page';
import { LoginPage } from '../pages/login.page';

type AppFixtures = {
  api: ToolshopApi;
  homePage: HomePage;
  productsPage: ProductsPage;
  loginPage: LoginPage;
};

export const test = base.extend<AppFixtures>({
  api: async ({ request }, use) => {
    await use(new ToolshopApi(request));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect };
