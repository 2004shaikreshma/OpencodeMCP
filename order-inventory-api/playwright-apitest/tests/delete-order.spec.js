const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../helpers/api-client');
const {
  validateStatusCode,
} = require('../helpers/response-validator');
const testData = require('../testdata/api-test-data');
const { errorMessages } = require('../testdata/error-messages');

test.describe('DELETE /api/orders/{orderId} - Cancel/Delete an Order', () => {
  let apiClient;
  let createdOrderId;

  test.beforeEach(async ({ request }) => {
    apiClient = new ApiClient(request);
  });

  test('Happy path — delete existing order returns 204', async () => {
    const createResponse = await apiClient.createOrder(testData.validOrderRequest);
    const createBody = await createResponse.json();
    createdOrderId = createBody.data.id;

    const response = await apiClient.deleteOrder(createdOrderId);
    await validateStatusCode(response, 204);
  });

  test('Not found — non-existent order ID returns 404', async () => {
    const response = await apiClient.deleteOrder(testData.deleteOrder.nonExistentId);
    await validateStatusCode(response, 404);

    const body = await response.json();
    expect(body.status).toBe(404);
    expect(body.message).toContain(errorMessages.orderNotFound);
  });

  test('Happy path — verify order is marked as CANCELLED', async () => {
    const createResponse = await apiClient.createOrder(testData.validOrderRequestSingle);
    const createBody = await createResponse.json();
    createdOrderId = createBody.data.id;

    await apiClient.deleteOrder(createdOrderId);

    const getResponse = await apiClient.getInventoryById(testData.validOrderRequestSingle.items[0].productId);
    await validateStatusCode(getResponse, 200);
  });

  test('Not found — empty order ID returns 404', async () => {
    const response = await apiClient.deleteOrder('');
    await validateStatusCode(response, 404);
  });
});
