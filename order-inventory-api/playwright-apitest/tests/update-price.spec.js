const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../helpers/api-client');
const {
  validateStatusCode,
  validateResponseSchema,
  validateDataTypes,
} = require('../helpers/response-validator');
const testData = require('../testdata/api-test-data');
const { errorMessages } = require('../testdata/error-messages');

test.describe('PUT /api/products/price-update - Update Product Price', () => {
  let apiClient;

  test.beforeEach(async ({ request }) => {
    apiClient = new ApiClient(request);
  });

  test('Happy path — valid price update returns 200 with updated product', async () => {
    const response = await apiClient.updateProductPrice(testData.validPriceUpdate);
    await validateStatusCode(response, 200);

    const body = await response.json();
    expect(body.status).toBe(200);
    expect(body.message).toBe('Price updated successfully');
    expect(body.data).toHaveProperty('id', testData.validPriceUpdate.productId);
    expect(body.data.price).toBe(testData.validPriceUpdate.newPrice);
  });

  test('Validation — missing product ID returns 400', async () => {
    const response = await apiClient.updateProductPrice(testData.invalidPriceUpdates.missingProductId);
    await validateStatusCode(response, 400);

    const body = await response.json();
    expect(body.status).toBe(400);
  });

  test('Validation — negative price returns 400', async () => {
    const response = await apiClient.updateProductPrice(testData.invalidPriceUpdates.negativePrice);
    await validateStatusCode(response, 400);

    const body = await response.json();
    expect(body.status).toBe(400);
    expect(body.message.toLowerCase()).toContain(errorMessages.invalidPrice.toLowerCase());
  });

  test('Validation — zero price returns 400', async () => {
    const response = await apiClient.updateProductPrice(testData.invalidPriceUpdates.zeroPrice);
    await validateStatusCode(response, 400);

    const body = await response.json();
    expect(body.status).toBe(400);
  });

  test('Not found — non-existent product ID returns 404', async () => {
    const response = await apiClient.updateProductPrice(testData.invalidPriceUpdates.nonExistentProduct);
    await validateStatusCode(response, 404);

    const body = await response.json();
    expect(body.status).toBe(404);
    expect(body.message).toContain(errorMessages.productNotFound);
  });

  test('Error handling — invalid price data type returns 400', async () => {
    const response = await apiClient.updateProductPrice(testData.invalidPriceUpdates.invalidDataType);
    await validateStatusCode(response, 400);

    const body = await response.json();
    expect(body.status).toBe(400);
  });

  test('Schema — response has correct structure', async () => {
    const response = await apiClient.updateProductPrice(testData.validPriceUpdate);
    await validateStatusCode(response, 200);

    const body = await validateResponseSchema(response, {
      status: 'number',
      message: 'string',
      data: 'object',
      timestamp: 'string',
    });

    expect(body.data).toHaveProperty('id');
    expect(body.data).toHaveProperty('name');
    expect(body.data).toHaveProperty('price');
    expect(body.data).toHaveProperty('category');
    expect(body.data).toHaveProperty('inStock');
    expect(body.data).toHaveProperty('stockQuantity');
  });

  test('Data types — updated product fields have correct types', async () => {
    const response = await apiClient.updateProductPrice(testData.validPriceUpdate);
    await validateStatusCode(response, 200);

    const body = await validateDataTypes(response, {
      status: 'number',
      message: 'string',
      data: 'object',
    });

    expect(typeof body.data.id).toBe('string');
    expect(typeof body.data.name).toBe('string');
    expect(typeof body.data.price).toBe('number');
    expect(typeof body.data.category).toBe('string');
    expect(typeof body.data.inStock).toBe('boolean');
    expect(typeof body.data.stockQuantity).toBe('number');
  });

  test('Data — verify price was actually updated', async () => {
    const updateData = {
      productId: testData.validProducts.anotherExistingId,
      newPrice: 99.99,
    };
    const response = await apiClient.updateProductPrice(updateData);
    await validateStatusCode(response, 200);

    const body = await response.json();
    expect(body.data.price).toBe(99.99);

    const verifyResponse = await apiClient.getInventoryById(updateData.productId);
    await validateStatusCode(verifyResponse, 200);
  });
});
