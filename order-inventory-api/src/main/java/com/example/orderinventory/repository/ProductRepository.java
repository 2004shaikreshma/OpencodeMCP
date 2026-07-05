package com.example.orderinventory.repository;

import com.example.orderinventory.model.Product;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class ProductRepository {
    private final ConcurrentHashMap<String, Product> products = new ConcurrentHashMap<>();

    public List<Product> findAll() {
        return new ArrayList<>(products.values());
    }

    public Optional<Product> findById(String id) {
        return Optional.ofNullable(products.get(id));
    }

    public Product save(Product product) {
        products.put(product.getId(), product);
        return product;
    }

    public void saveAll(List<Product> productList) {
        productList.forEach(p -> products.put(p.getId(), p));
    }

    public boolean existsById(String id) {
        return products.containsKey(id);
    }

    public long count() {
        return products.size();
    }
}
