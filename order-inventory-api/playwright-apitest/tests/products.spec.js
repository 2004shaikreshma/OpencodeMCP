const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../helpers/api-client');
const {
  validateStatusCode,
  validateResponseSchema,
  validateDataTypes,
} = require('../helpers/response-validator');
const { endpoints } = require('../testdata/api-endpoints');

test.describe('GET /api/products - Browse All Products', () => {
  let apiClient;

  test.beforeEach(async ({ request }) => {
    apiClient = new ApiClient(request);
  });

  test('Happy path — should return 200 with list of products', async () => {
    const response = await apiClient.getAllProducts();
    await validateStatusCode(response, 200);

    const body = await response.json();

    expect(body).toHaveProperty('status', 200);
    expect(body).toHaveProperty('message', 'Products retrieved successfully');
    expect(body).toHaveProperty('data');
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThanOrEqual(20);
  });

  test('Schema — response has correct structure', async () => {
    const response = await apiClient.getAllProducts();
    await validateStatusCode(response, 200);

    await validateResponseSchema(response, {
      status: 'number',
      message: 'string',
      data: 'array',
      timestamp: 'string',
    });

    const body = await response.json();
    for (const product of body.data) {
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('category');
      expect(product).toHaveProperty('inStock');
      expect(product).toHaveProperty('stockQuantity');
    }
  });

  test('Data types — all product fields have correct types', async () => {
    const response = await apiClient.getAllProducts();
    const body = await validateDataTypes(response, {
      status: 'number',
      message: 'string',
      data: 'array',
    });

    for (const product of body.data) {
      expect(typeof product.id).toBe('string');
      expect(typeof product.name).toBe('string');
      expect(typeof product.price).toBe('number');
      expect(typeof product.category).toBe('string');
      expect(typeof product.inStock).toBe('boolean');
      expect(typeof product.stockQuantity).toBe('number');
    }
  });

  test('Data — products contain expected fields', async () => {
    const response = await apiClient.getAllProducts();
    const body = await response.json();

    for (const product of body.data) {
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('category');
      expect(product).toHaveProperty('inStock');
      expect(product).toHaveProperty('stockQuantity');
    }
  });

  test('Data — prices are positive numbers', async () => {
    const response = await apiClient.getAllProducts();
    const body = await response.json();

    for (const product of body.data) {
      expect(product.price).toBeGreaterThan(0);
    }
  });
});
