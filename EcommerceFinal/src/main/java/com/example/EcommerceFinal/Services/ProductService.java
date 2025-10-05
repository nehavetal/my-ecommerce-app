package com.example.EcommerceFinal.Services;

import java.util.List;
import com.example.EcommerceFinal.entities.Product;

public interface ProductService {
    void save(Product product);

    List<Product> getp();

    List<Product> getAllc(String category);

    List<Product> getAllprl(double price);

    List<Product> getAllprg(double price);

    List<Product> getAllyName(String name);

	List<Product> getAllProducts();

	Product getProductById(Long id);
}
