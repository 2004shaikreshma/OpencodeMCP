package com.example.orderinventory.service;

import com.example.orderinventory.dto.CreateOrderRequest;
import com.example.orderinventory.model.Order;
import com.example.orderinventory.model.Product;
import com.example.orderinventory.repository.OrderRepository;
import com.example.orderinventory.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    public Order createOrder(CreateOrderRequest request) {
        List<Order.OrderItem> items = request.getItems().stream().map(itemReq -> {
            Product product = productRepository.findById(itemReq.getProductId())
                    .orElseThrow(() -> new IllegalArgumentException("Product not found: " + itemReq.getProductId()));
            if (product.getStockQuantity() < itemReq.getQuantity()) {
                throw new IllegalArgumentException("Insufficient stock for product: " + product.getName());
            }
            return new Order.OrderItem(product.getId(), product.getName(), itemReq.getQuantity(), product.getPrice());
        }).collect(Collectors.toList());

        double total = Math.round(items.stream().mapToDouble(i -> i.getUnitPrice() * i.getQuantity()).sum() * 100.0) / 100.0;

        Order order = new Order(null, items, total, request.getCustomerName(), request.getCustomerEmail());
        return orderRepository.save(order);
    }

    public void cancelOrder(String orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found: " + orderId));
        order.setStatus("CANCELLED");
        orderRepository.save(order);
    }
}
