const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../helpers/api-client');
const {
  validateStatusCode,
  validateResponseSchema,
  validateDataTypes,
} = require('../helpers/response-validator');
const testData = require('../testdata/api-test-data');
const { errorMessages } = require('../testdata/error-messages');

test.describe('POST /api/orders - Create a New Order', () => {
  let apiClient;

  test.beforeEach(async ({ request }) => {
    apiClient = new ApiClient(request);
  });

  test('Happy path — valid order returns 201 with order details', async () => {
    const response = await apiClient.createOrder(testData.validOrderRequest);
    await validateStatusCode(response, 201);

    const body = await response.json();
    expect(body.status).toBe(201);
    expect(body.message).toBe('Order created successfully');
    expect(body.data).toHaveProperty('id');
    expect(body.data.id).toMatch(/^ORD-\d+$/);
    expect(body.data.customerName).toBe(testData.validOrderRequest.customerName);
    expect(body.data.customerEmail).toBe(testData.validOrderRequest.customerEmail);
    expect(body.data.status).toBe('CREATED');
    expect(body.data.items.length).toBe(2);
    expect(body.data.totalAmount).toBeGreaterThan(0);
  });

  test('Happy path — single item order returns 201', async () => {
    const response = await apiClient.createOrder(testData.validOrderRequestSingle);
    await validateStatusCode(response, 201);

    const body = await response.json();
    expect(body.data.items.length).toBe(1);
  });

  test('Validation — missing customer name returns 400', async () => {
    const response = await apiClient.createOrder(testData.invalidOrderRequests.missingCustomerName);
    await validateStatusCode(response, 400);

    const body = await response.json();
    expect(body.status).toBe(400);
    expect(body.message.toLowerCase()).toContain(errorMessages.missingCustomerName.toLowerCase());
  });

  test('Validation — missing customer email returns 400', async () => {
    const response = await apiClient.createOrder(testData.invalidOrderRequests.missingCustomerEmail);
    await validateStatusCode(response, 400);

    const body = await response.json();
    expect(body.status).toBe(400);
    expect(body.message.toLowerCase()).toContain(errorMessages.missingCustomerEmail.toLowerCase());
  });

  test('Validation — invalid email format returns 400', async () => {
    const response = await apiClient.createOrder(testData.invalidOrderRequests.invalidEmail);
    await validateStatusCode(response, 400);

    const body = await response.json();
    expect(body.status).toBe(400);
    expect(body.message.toLowerCase()).toContain(errorMessages.invalidEmail.toLowerCase());
  });

  test('Validation — empty items list returns 400', async () => {
    const response = await apiClient.createOrder(testData.invalidOrderRequests.emptyItems);
    await validateStatusCode(response, 400);

    const body = await response.json();
    expect(body.status).toBe(400);
  });

  test('Validation — negative quantity returns 400', async () => {
    const response = await apiClient.createOrder(testData.invalidOrderRequests.negativeQuantity);
    await validateStatusCode(response, 400);

    const body = await response.json();
    expect(body.status).toBe(400);
  });

  test('Not found — non-existent product ID in order returns 404', async () => {
    const response = await apiClient.createOrder(testData.invalidOrderRequests.nonExistentProduct);
    await validateStatusCode(response, 404);

    const body = await response.json();
    expect(body.status).toBe(404);
  });

  test('Error handling — insufficient stock returns 400 or 404', async () => {
    const response = await apiClient.createOrder(testData.invalidOrderRequests.insufficientStock);
    const status = response.status();
    expect([400, 404]).toContain(status);
  });

  test('Schema — response has correct structure for created order', async () => {
    const response = await apiClient.createOrder(testData.validOrderRequest);
    await validateStatusCode(response, 201);

    await validateResponseSchema(response, {
      status: 'number',
      message: 'string',
      data: 'object',
      timestamp: 'string',
    });
  });

  test('Data types — order fields have correct types', async () => {
    const response = await apiClient.createOrder(testData.validOrderRequest);
    await validateStatusCode(response, 201);

    const body = await validateDataTypes(response, {
      status: 'number',
      message: 'string',
      data: 'object',
    });

    expect(typeof body.data.id).toBe('string');
    expect(typeof body.data.customerName).toBe('string');
    expect(typeof body.data.customerEmail).toBe('string');
    expect(typeof body.data.totalAmount).toBe('number');
    expect(typeof body.data.status).toBe('string');
    expect(Array.isArray(body.data.items)).toBe(true);
  });

  test('Data — order total is correctly calculated', async () => {
    const response = await apiClient.createOrder(testData.validOrderRequest);
    await validateStatusCode(response, 201);

    const body = await response.json();
    const expectedTotal = testData.validOrderRequest.items.reduce((sum, item) => {
      const product = body.data.items.find((i) => i.productId === item.productId);
      return sum + (product ? product.unitPrice * item.quantity : 0);
    }, 0);
    expect(body.data.totalAmount).toBe(expectedTotal);
  });
});
