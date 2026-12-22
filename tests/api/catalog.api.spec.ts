import { test, expect } from '../../src/fixtures/test';
import { extractCollection, isProduct } from '../../src/api/contract';

test.describe('Catalog API @smoke', () => {
  test('GET /products returns a collection of valid product records', async ({ api }) => {
    const response = await api.getProducts();
    expect(response.status(), await response.text()).toBe(200);

    const products = extractCollection(await response.json(), isProduct);
    expect(products.length).toBeGreaterThan(0);
    expect(products[0]).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        price: expect.any(Number),
      }),
    );
  });

  test('GET /categories returns a successful response', async ({ api }) => {
    const response = await api.getCategories();
    expect(response.status(), await response.text()).toBe(200);
    const payload: unknown = await response.json();
    expect(payload).toBeTruthy();
  });

  test('product search endpoint returns a successful response for a common term', async ({
    api,
  }) => {
    const response = await api.searchProducts('hammer');
    // The exact endpoint/query contract must be confirmed against live Swagger.
    // This assertion intentionally surfaces drift rather than silently accepting 404.
    expect(response.status(), await response.text()).toBe(200);
    const products = extractCollection(await response.json(), isProduct);
    expect(products.length).toBeGreaterThan(0);
  });
});
