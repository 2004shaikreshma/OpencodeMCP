package com.example.orderinventory.repository;

import com.example.orderinventory.model.Order;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Repository
public class OrderRepository {
    private final ConcurrentHashMap<String, Order> orders = new ConcurrentHashMap<>();
    private final AtomicInteger idCounter = new AtomicInteger(1);

    public List<Order> findAll() {
        return new ArrayList<>(orders.values());
    }

    public Optional<Order> findById(String id) {
        return Optional.ofNullable(orders.get(id));
    }

    public Order save(Order order) {
        if (order.getId() == null) {
            order.setId("ORD-" + idCounter.getAndIncrement());
        }
        orders.put(order.getId(), order);
        return order;
    }

    public boolean existsById(String id) {
        return orders.containsKey(id);
    }

    public void deleteById(String id) {
        orders.remove(id);
    }
}
