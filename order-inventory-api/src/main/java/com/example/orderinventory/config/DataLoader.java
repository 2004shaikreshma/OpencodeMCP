package com.example.orderinventory.config;

import com.example.orderinventory.model.Product;
import com.example.orderinventory.repository.ProductRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {
    private final ProductRepository productRepository;
    private final ObjectMapper objectMapper;

    public DataLoader(ProductRepository productRepository, ObjectMapper objectMapper) {
        this.productRepository = productRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(String... args) {
        try (InputStream is = getClass().getResourceAsStream("/products.json")) {
            if (is == null) {
                throw new RuntimeException("products.json not found in classpath");
            }
            List<Product> products = objectMapper.readValue(is, new TypeReference<List<Product>>() {});
            productRepository.saveAll(products);
            System.out.println("Loaded " + products.size() + " products into memory.");
        } catch (Exception e) {
            throw new RuntimeException("Failed to load products.json", e);
        }
    }
}
