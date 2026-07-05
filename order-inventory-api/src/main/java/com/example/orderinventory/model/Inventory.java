package com.example.orderinventory.model;

public class Inventory {
    private String productId;
    private String productName;
    private boolean inStock;
    private int stockQuantity;
    private String status;

    public Inventory() {}

    public Inventory(String productId, String productName, boolean inStock, int stockQuantity) {
        this.productId = productId;
        this.productName = productName;
        this.inStock = inStock;
        this.stockQuantity = stockQuantity;
        this.status = inStock ? "IN_STOCK" : "OUT_OF_STOCK";
    }

    public String getProductId() { return productId; }
    public void setProductId(String productId) { this.productId = productId; }
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    public boolean isInStock() { return inStock; }
    public void setInStock(boolean inStock) { this.inStock = inStock; }
    public int getStockQuantity() { return stockQuantity; }
    public void setStockQuantity(int stockQuantity) { this.stockQuantity = stockQuantity; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
