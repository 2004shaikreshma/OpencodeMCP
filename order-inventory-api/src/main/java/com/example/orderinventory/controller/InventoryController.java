package com.example.orderinventory.controller;

import com.example.orderinventory.dto.ApiResponse;
import com.example.orderinventory.model.Inventory;
import com.example.orderinventory.service.InventoryService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class InventoryController {
    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @GetMapping({"/inventory/", "/inventory/{productId}"})
    public ResponseEntity<?> getInventory(@PathVariable(required = false) String productId) {
        if (productId == null || productId.trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponse.error(404, "Product not found"));
        }
        Inventory inventory = inventoryService.getInventoryByProductId(productId);
        ApiResponse<Inventory> response = ApiResponse.success(200, "Inventory retrieved successfully", inventory);
        return ResponseEntity.ok(response);
    }
}
