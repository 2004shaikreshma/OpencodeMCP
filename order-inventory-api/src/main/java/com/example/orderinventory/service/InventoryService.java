package com.example.orderinventory.service;

import com.example.orderinventory.model.Inventory;
import com.example.orderinventory.model.Product;
import com.example.orderinventory.repository.ProductRepository;
import org.springframework.stereotype.Service;

@Service
public class InventoryService {
    private final ProductRepository productRepository;

    public InventoryService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public Inventory getInventoryByProductId(String productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new IllegalArgumentException("Product not found: " + productId));
        return new Inventory(product.getId(), product.getName(), product.isInStock(), product.getStockQuantity());
    }
}
