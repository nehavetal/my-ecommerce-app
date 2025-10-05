package com.example.EcommerceFinal.daos;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.EcommerceFinal.Repos.ProductRepo;
import com.example.EcommerceFinal.Services.ProductService;
import com.example.EcommerceFinal.entities.Product;

@Service
public class ProductDao implements ProductService {

    @Autowired 
    private ProductRepo prepo;

    // Save or update product
    @Override
    public void save(Product p) {
        if (p != null) {
            prepo.save(p);
        }
    }

    public void saveProduct(Product prod) {
        if (prod != null) {
            prepo.save(prod);
        }
    }

    // Get all products
    @Override
    public List<Product> getAllProducts() {
        return (List<Product>) prepo.findAll();
    }

    // Get product by ID
    public Product getProductById(Long id) {
        if (id == null) return null;
        Optional<Product> product = prepo.findById(id);
        return product.orElse(null);
    }

    // Delete product by ID
    public boolean deleteProduct(Long id) {
        if (id == null) return false;
        if (prepo.existsById(id)) {
            prepo.deleteById(id);
            return true;
        }
        return false;
    }

    // Additional methods for filters/search
    @Override
    public List<Product> getAllc(String category) {
        return prepo.findAllByCategory(category);
    }

    @Override
    public List<Product> getAllprl(double price) {
        return prepo.findAllByPriceLessThan(price);
    }

    @Override
    public List<Product> getAllprg(double price) {
        return prepo.findAllByPriceGreaterThan(price);
    }

    @Override
    public List<Product> getAllyName(String name) {
        return prepo.findAllByNameContainingIgnoreCase(name);
    }

    @Override
    public List<Product> getp() {
        return getAllProducts();
    }
}
