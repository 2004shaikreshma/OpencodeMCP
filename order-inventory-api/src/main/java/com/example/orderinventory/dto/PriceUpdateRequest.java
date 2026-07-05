package com.example.orderinventory.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

public class PriceUpdateRequest {

    @NotBlank(message = "Product ID is required")
    private String productId;

    @Positive(message = "Price must be positive")
    private double newPrice;

    public String getProductId() { return productId; }
    public void setProductId(String productId) { this.productId = productId; }
    public double getNewPrice() { return newPrice; }
    public void setNewPrice(double newPrice) { this.newPrice = newPrice; }
}
