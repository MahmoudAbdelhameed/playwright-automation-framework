/**
 * Keep endpoint paths in one place. These are candidate paths aligned with the
 * currently published Toolshop API resource groups; verify them against Swagger
 * before extending mutation coverage.
 */
export const endpoints = {
  products: '/products',
  productSearch: '/products/search',
  categories: '/categories',
  login: '/users/login',
} as const;
