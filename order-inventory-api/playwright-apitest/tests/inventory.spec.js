const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../helpers/api-client');
const {
  validateStatusCode,
  validateResponseSchema,
  validateDataTypes,
} = require('../helpers/response-validator');
const testData = require('../testdata/api-test-data');

test.describe('GET /api/inventory/{productId} - Check Inventory Status', () => {
  let apiClient;

  test.beforeEach(async ({ request }) => {
    apiClient = new ApiClient(request);
  });

  test('Happy path — existing product returns 200 with inventory details', async () => {
    const response = await apiClient.getInventoryById(testData.validProducts.existingId);
    await validateStatusCode(response, 200);

    const body = await response.json();
    expect(body.status).toBe(200);
    expect(body.message).toBe('Inventory retrieved successfully');
    expect(body.data).toHaveProperty('productId', testData.validProducts.existingId);
    expect(body.data).toHaveProperty('productName');
    expect(body.data).toHaveProperty('inStock');
    expect(body.data).toHaveProperty('stockQuantity');
    expect(body.data).toHaveProperty('status');
  });

  test('Not found — non-existent product ID returns 404', async () => {
    const response = await apiClient.getInventoryById(testData.validProducts.nonExistentId);
    await validateStatusCode(response, 404);

    const body = await response.json();
    expect(body.status).toBe(404);
    expect(body.message).toContain('Product not found');
  });

  test('Schema — response has correct structure for success', async () => {
    const response = await apiClient.getInventoryById(testData.validProducts.existingId);
    await validateStatusCode(response, 200);

    await validateResponseSchema(response, {
      status: 'number',
      message: 'string',
      data: 'object',
      timestamp: 'string',
    });

    const body = await response.json();
    expect(body.data).toHaveProperty('productId');
    expect(body.data).toHaveProperty('productName');
    expect(body.data).toHaveProperty('inStock');
    expect(body.data).toHaveProperty('stockQuantity');
    expect(body.data).toHaveProperty('status');
  });

  test('Data types — inventory fields have correct types', async () => {
    const response = await apiClient.getInventoryById(testData.validProducts.existingId);
    await validateStatusCode(response, 200);

    const body = await validateDataTypes(response, {
      status: 'number',
      message: 'string',
      data: 'object',
    });

    expect(typeof body.data.productId).toBe('string');
    expect(typeof body.data.productName).toBe('string');
    expect(typeof body.data.inStock).toBe('boolean');
    expect(typeof body.data.stockQuantity).toBe('number');
    expect(typeof body.data.status).toBe('string');
  });

  test('Not found — empty string product ID returns 404', async () => {
    const response = await apiClient.getInventoryById('');
    await validateStatusCode(response, 404);
  });

  test('Data — out of stock product shows correct status', async () => {
    const response = await apiClient.getInventoryById(testData.validProducts.outOfStockId);
    await validateStatusCode(response, 200);

    const body = await response.json();
    expect(body.data.inStock).toBe(false);
    expect(body.data.stockQuantity).toBe(0);
    expect(body.data.status).toBe('OUT_OF_STOCK');
  });

  test('Data — in stock product shows correct status', async () => {
    const response = await apiClient.getInventoryById(testData.validProducts.existingId);
    await validateStatusCode(response, 200);

    const body = await response.json();
    expect(body.data.inStock).toBe(true);
    expect(body.data.stockQuantity).toBeGreaterThan(0);
    expect(body.data.status).toBe('IN_STOCK');
  });
});
