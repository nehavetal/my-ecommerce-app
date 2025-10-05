package com.example.EcommerceFinal.Controller;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import com.example.EcommerceFinal.daos.Admindao;
import com.example.EcommerceFinal.daos.ContactDao;
import com.example.EcommerceFinal.daos.OrderDao;
import com.example.EcommerceFinal.daos.ProductDao;
import com.example.EcommerceFinal.daos.UserDao;
import com.example.EcommerceFinal.entities.*;

import jakarta.validation.Valid;

@RestController // response body
@RequestMapping("/admin")//endpoints
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")//frontend-backend communication
public class AdminController {

    @Autowired //Injects instances of DAO classe
    private Admindao serA;

    @Autowired
    private UserDao serU;

    @Autowired
    private ProductDao serP;

    @Autowired
    private OrderDao serO;

    @Autowired
    private ContactDao serC;

    @PostMapping("/save") // handle post request
    public ResponseEntity<?> saveAdmin(@RequestBody @Valid Admin a) { // Returns a response with status and message.
        if (serA.getAdminByEmail(a.getEmail()) != null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Admin already exists"));
        }
        if (a.getPassword() == null || a.getPassword().isBlank() || !a.getPassword().equals(a.getCnfPassword())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Password mismatch"));
        }
        a.setRegisteredAt(LocalDateTime.now());
        serA.saveAdmin(a);
        return ResponseEntity.ok(Map.of("message", "Admin registered successfully", "admin", a));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Admin>> getAllAdmins() {
        return ResponseEntity.ok(serA.getAllAdmins());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getAdminById(@PathVariable Long id) {
        Admin a = serA.getAdminById(id);
        if (a == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Admin not found"));
        }
        return ResponseEntity.ok(a);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateAdmin(@PathVariable Long id, @RequestBody Admin u) {
        Admin a = serA.getAdminById(id);
        if (a == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Admin not found"));
        }

        a.setName(u.getName());
        a.setEmail(u.getEmail());
        if (u.getPassword() != null && !u.getPassword().isBlank()) {
            if (!u.getPassword().equals(u.getCnfPassword())) {
                return ResponseEntity.badRequest().body(Map.of("message", "Password mismatch"));
            }
            a.setPassword(u.getPassword());
        }
        serA.saveAdmin(a);
        return ResponseEntity.ok(Map.of("message", "Admin updated successfully", "admin", a));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteAdmin(@PathVariable Long id) {
        return serA.deleteAdmin(id)
                ? ResponseEntity.ok(Map.of("message", "Admin deleted successfully"))
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Admin not found"));
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(serU.getAllUsers());
    }

    @PutMapping("/user/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody User u) {
        User user = serU.getUserById(id);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "User not found"));
        }
        user.setName(u.getName());
        user.setEmail(u.getEmail());
        serU.saveUser(user);
        return ResponseEntity.ok(Map.of("message", "User updated successfully", "user", user));
    }

    @DeleteMapping("/user/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        return serU.deleteUser(id)
                ? ResponseEntity.ok(Map.of("message", "User deleted successfully"))
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "User not found"));
    }

    @GetMapping("/products")
    public ResponseEntity<Object> getAllProducts() {
        return ResponseEntity.ok(serP.getAllProducts());
    }

    @PutMapping("/products/{id}")
    public ResponseEntity<?> updateProduct(@PathVariable Long id, @RequestBody Product p) {
        Product prod = serP.getProductById(id);
        if (prod == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Product not found"));
        }
        prod.setName(p.getName());
        prod.setPrice(p.getPrice());
        serP.saveProduct(prod);
        return ResponseEntity.ok(Map.of("message", "Product updated successfully", "product", prod));
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        return serP.deleteProduct(id)
                ? ResponseEntity.ok(Map.of("message", "Product deleted successfully"))
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Product not found"));
    }

    @GetMapping("/orders")
    public ResponseEntity<Object> getAllOrders() {
        return ResponseEntity.ok(serO.getAllOrders());
    }

    @GetMapping("/contacts")
    public ResponseEntity<List<ContactMessage>> getAllContacts() {
        return ResponseEntity.ok(serC.getAllMessages());
    }
}
