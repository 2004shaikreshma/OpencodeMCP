const { request } = require('@playwright/test');
const { endpoints } = require('../testdata/api-endpoints');

class ApiClient {
  constructor(requestContext) {
    this.request = requestContext;
  }

  async getAllProducts() {
    return this.request.get(endpoints.getAllProducts);
  }

  async getInventoryById(productId) {
    return this.request.get(endpoints.getInventoryById(productId));
  }

  async createOrder(orderData) {
    return this.request.post(endpoints.createOrder, { data: orderData });
  }

  async updateProductPrice(priceData) {
    return this.request.put(endpoints.updateProductPrice, { data: priceData });
  }

  async deleteOrder(orderId) {
    return this.request.delete(endpoints.deleteOrder(orderId));
  }
}

module.exports = { ApiClient };
