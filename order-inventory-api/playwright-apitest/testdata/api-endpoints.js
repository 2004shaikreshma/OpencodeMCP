const BASE_PATH = '/api';

module.exports = {
  endpoints: {
    getAllProducts: `${BASE_PATH}/products`,
    getInventoryById: (productId) => `${BASE_PATH}/inventory/${productId}`,
    createOrder: `${BASE_PATH}/orders`,
    updateProductPrice: `${BASE_PATH}/products/price-update`,
    deleteOrder: (orderId) => `${BASE_PATH}/orders/${orderId}`,
  },
};
