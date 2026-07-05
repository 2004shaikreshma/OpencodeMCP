# Order & Inventory Management REST API

## Prerequisites

- Java 17+
- Gradle (or use the included `gradlew`)
- Node.js 18+ (for Playwright tests)

---

## Build & Run

```bash
# Build the project
cd order-inventory-api
gradlew.bat build

# Run the API server (starts on http://localhost:8080)
gradlew.bat bootRun
```

The server starts with 22 sample products pre-loaded in memory.

---

## API Endpoints

### GET /api/products — Browse all products
```bash
curl http://localhost:8080/api/products
```
**Expected: 200**
```json
{
  "status": 200,
  "message": "Products retrieved successfully",
  "data": [
    {
      "id": "PROD-001",
      "name": "Wireless Mouse",
      "price": 29.99,
      "category": "Electronics",
      "inStock": true,
      "stockQuantity": 150
    }
  ],
  "timestamp": "2026-07-02T18:00:00"
}
```

### GET /api/inventory/{productId} — Check inventory
```bash
curl http://localhost:8080/api/inventory/PROD-001
```
**Expected: 200**
```json
{
  "status": 200,
  "message": "Inventory retrieved successfully",
  "data": {
    "productId": "PROD-001",
    "productName": "Wireless Mouse",
    "inStock": true,
    "stockQuantity": 150,
    "status": "IN_STOCK"
  }
}
```
```bash
curl http://localhost:8080/api/inventory/PROD-999
```
**Expected: 404**
```json
{
  "status": 404,
  "message": "Product not found: PROD-999"
}
```

### POST /api/orders — Create an order
```bash
curl -X POST http://localhost:8080/api/orders ^
  -H "Content-Type: application/json" ^
  -d "{\"customerName\":\"John Doe\",\"customerEmail\":\"john@example.com\",\"items\":[{\"productId\":\"PROD-001\",\"quantity\":2},{\"productId\":\"PROD-002\",\"quantity\":1}]}"
```
**Expected: 201**
```json
{
  "status": 201,
  "message": "Order created successfully",
  "data": {
    "id": "ORD-1",
    "items": [
      { "productId": "PROD-001", "productName": "Wireless Mouse", "quantity": 2, "unitPrice": 29.99 },
      { "productId": "PROD-002", "productName": "Mechanical Keyboard", "quantity": 1, "unitPrice": 89.99 }
    ],
    "totalAmount": 149.97,
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "status": "CREATED",
    "createdAt": "2026-07-02T18:00:00"
  }
}
```
```bash
curl -X POST http://localhost:8080/api/orders ^
  -H "Content-Type: application/json" ^
  -d "{\"customerName\":\"\",\"customerEmail\":\"bad\",\"items\":[]}"
```
**Expected: 400**

### PUT /api/products/price-update — Update product price
```bash
curl -X PUT http://localhost:8080/api/products/price-update ^
  -H "Content-Type: application/json" ^
  -d "{\"productId\":\"PROD-001\",\"newPrice\":35.99}"
```
**Expected: 200**
```json
{
  "status": 200,
  "message": "Price updated successfully",
  "data": {
    "id": "PROD-001",
    "name": "Wireless Mouse",
    "price": 35.99,
    "category": "Electronics",
    "inStock": true,
    "stockQuantity": 150
  }
}
```
```bash
curl -X PUT http://localhost:8080/api/products/price-update ^
  -H "Content-Type: application/json" ^
  -d "{\"productId\":\"PROD-999\",\"newPrice\":49.99}"
```
**Expected: 404**

### DELETE /api/orders/{orderId} — Cancel/delete an order
```bash
# First create an order to get an ID
curl -X POST http://localhost:8080/api/orders -H "Content-Type: application/json" -d "{\"customerName\":\"Test\",\"customerEmail\":\"test@test.com\",\"items\":[{\"productId\":\"PROD-001\",\"quantity\":1}]}"

# Then delete it (replace ORD-1 with the actual ID)
curl -X DELETE http://localhost:8080/api/orders/ORD-1
```
**Expected: 204** (no content)
```bash
curl -X DELETE http://localhost:8080/api/orders/ORD-999
```
**Expected: 404**

---

## Run Playwright Tests

```bash
# Ensure the API server is running on http://localhost:8080

cd order-inventory-api/playwright-apitest

# Install dependencies
npm init -y
npm install @playwright/test
npx playwright install

# Run all API tests
npx playwright test

# Run tests with HTML report
npx playwright test --reporter=html
npx playwright show-report
```

---

## Project Structure

```
order-inventory-api/
├── build.gradle
├── settings.gradle
├── src/main/java/com/example/orderinventory/
│   ├── OrderInventoryApplication.java
│   ├── config/     (DataLoader, GlobalExceptionHandler)
│   ├── controller/ (ProductController, InventoryController, OrderController)
│   ├── dto/        (CreateOrderRequest, PriceUpdateRequest, ApiResponse)
│   ├── model/      (Product, Inventory, Order)
│   ├── repository/ (ProductRepository, OrderRepository)
│   └── service/    (ProductService, InventoryService, OrderService)
├── src/main/resources/products.json
└── playwright-apitest/
    ├── playwright.config.js
    ├── testdata/    (api-endpoints.js, api-test-data.js, error-messages.js)
    ├── helpers/     (api-client.js, response-validator.js)
    └── tests/       (products.spec.js, inventory.spec.js, create-order.spec.js,
                     update-price.spec.js, delete-order.spec.js)
```
