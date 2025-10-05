package com.example.EcommerceFinal.Repos;

import java.util.List;
import java.util.Optional;

import com.example.EcommerceFinal.entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepo extends JpaRepository<Product, Long> {

    List<Product> findAllByCategory(String category);

    List<Product> findAllByPriceLessThan(double price);

    List<Product> findAllByPriceGreaterThan(double price);

    List<Product> findAllByNameContainingIgnoreCase(String name);

    Optional<Product> findById(Long id);

    boolean existsById(Long id);

    void deleteById(Long id);
}
