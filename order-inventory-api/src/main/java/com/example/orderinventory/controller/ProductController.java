package com.example.orderinventory.controller;

import com.example.orderinventory.dto.ApiResponse;
import com.example.orderinventory.dto.PriceUpdateRequest;
import com.example.orderinventory.model.Product;
import com.example.orderinventory.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/products")
    public ResponseEntity<ApiResponse<List<Product>>> getAllProducts() {
        List<Product> products = productService.getAllProducts();
        ApiResponse<List<Product>> response = ApiResponse.success(200, "Products retrieved successfully", products);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/products/price-update")
    public ResponseEntity<ApiResponse<Product>> updatePrice(@Valid @RequestBody PriceUpdateRequest request) {
        Product product = productService.updatePrice(request.getProductId(), request.getNewPrice());
        ApiResponse<Product> response = ApiResponse.success(200, "Price updated successfully", product);
        return ResponseEntity.ok(response);
    }
}
