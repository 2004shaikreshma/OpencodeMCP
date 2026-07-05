package com.example.orderinventory.controller;

import com.example.orderinventory.dto.ApiResponse;
import com.example.orderinventory.dto.CreateOrderRequest;
import com.example.orderinventory.model.Order;
import com.example.orderinventory.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/orders")
    public ResponseEntity<ApiResponse<Order>> createOrder(@Valid @RequestBody CreateOrderRequest request) {
        Order order = orderService.createOrder(request);
        ApiResponse<Order> response = ApiResponse.success(201, "Order created successfully", order);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @DeleteMapping({"/orders/", "/orders/{orderId}"})
    public ResponseEntity<?> cancelOrder(@PathVariable(required = false) String orderId) {
        if (orderId == null || orderId.trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponse.error(404, "Order not found"));
        }
        orderService.cancelOrder(orderId);
        return ResponseEntity.noContent().build();
    }
}
