package com.example.EcommerceFinal.Controller;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.EcommerceFinal.Services.ProductService;
import com.example.EcommerceFinal.entities.Product;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    @Autowired 
    private ProductService ser;

    @PostMapping("/save")
    public ResponseEntity<Product> saveProduct(@RequestBody @Valid Product product) {
        ser.save(product);
        return ResponseEntity.ok(product);
    }

    @GetMapping("/getp")
    public ResponseEntity<List<Product>> getAllProducts() {
        List<Product> li = ser.getp();
        return ResponseEntity.ok(li);
    }
    
    @GetMapping("/getById/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        Product product = ser.getProductById(id);
        if (product != null) {
            return ResponseEntity.ok(product);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null); 
        }
    }


    @GetMapping("/getAllpc")
    public ResponseEntity<List<Product>> getAllByCategory(
        @RequestParam @NotBlank(message = "Category is required") String category) {
        List<Product> li = ser.getAllc(category);
        return ResponseEntity.ok(li);
    }

    @GetMapping("/getAllprl")
    public ResponseEntity<List<Product>> getAllByPriceLessThan(
        @RequestParam @Min(value = 0, message = "Price must be non-negative") double price) {
        List<Product> li = ser.getAllprl(price);
        return ResponseEntity.ok(li);
    }

    @GetMapping("/getAllprg")
    public ResponseEntity<List<Product>> getAllByPriceGreaterThan(
        @RequestParam @Min(value = 0, message = "Price must be non-negative") double price) {
        List<Product> li = ser.getAllprg(price);
        return ResponseEntity.ok(li);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Product>> searchByName(
        @RequestParam @NotBlank(message = "Name is required") String name) {
        List<Product> li = ser.getAllyName(name);
        return ResponseEntity.ok(li);
    }
}
