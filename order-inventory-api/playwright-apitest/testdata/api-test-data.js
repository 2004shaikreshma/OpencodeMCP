module.exports = {
  validProducts: {
    existingId: 'PROD-001',
    anotherExistingId: 'PROD-002',
    outOfStockId: 'PROD-006',
    nonExistentId: 'PROD-999',
  },

  validOrderRequest: {
    customerName: 'John Doe',
    customerEmail: 'john.doe@example.com',
    items: [
      { productId: 'PROD-001', quantity: 2 },
      { productId: 'PROD-002', quantity: 1 },
    ],
  },

  validOrderRequestSingle: {
    customerName: 'Jane Smith',
    customerEmail: 'jane.smith@example.com',
    items: [
      { productId: 'PROD-003', quantity: 3 },
    ],
  },

  invalidOrderRequests: {
    missingCustomerName: {
      customerEmail: 'test@example.com',
      items: [{ productId: 'PROD-001', quantity: 1 }],
    },
    missingCustomerEmail: {
      customerName: 'Test User',
      items: [{ productId: 'PROD-001', quantity: 1 }],
    },
    invalidEmail: {
      customerName: 'Test User',
      customerEmail: 'not-an-email',
      items: [{ productId: 'PROD-001', quantity: 1 }],
    },
    emptyItems: {
      customerName: 'Test User',
      customerEmail: 'test@example.com',
      items: [],
    },
    negativeQuantity: {
      customerName: 'Test User',
      customerEmail: 'test@example.com',
      items: [{ productId: 'PROD-001', quantity: -1 }],
    },
    nonExistentProduct: {
      customerName: 'Test User',
      customerEmail: 'test@example.com',
      items: [{ productId: 'PROD-999', quantity: 1 }],
    },
    insufficientStock: {
      customerName: 'Test User',
      customerEmail: 'test@example.com',
      items: [{ productId: 'PROD-004', quantity: 999 }],
    },
  },

  validPriceUpdate: {
    productId: 'PROD-001',
    newPrice: 35.99,
  },

  invalidPriceUpdates: {
    missingProductId: {
      newPrice: 49.99,
    },
    negativePrice: {
      productId: 'PROD-001',
      newPrice: -10.00,
    },
    zeroPrice: {
      productId: 'PROD-001',
      newPrice: 0,
    },
    nonExistentProduct: {
      productId: 'PROD-999',
      newPrice: 49.99,
    },
    invalidDataType: {
      productId: 'PROD-001',
      newPrice: 'not-a-number',
    },
  },

  deleteOrder: {
    nonExistentId: 'ORD-999',
  },
};
