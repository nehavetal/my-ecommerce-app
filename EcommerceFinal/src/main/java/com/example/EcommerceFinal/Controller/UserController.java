package com.example.EcommerceFinal.Controller;

import java.time.LocalDateTime;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import com.example.EcommerceFinal.Services.UserSer;
import com.example.EcommerceFinal.entities.Login;
import com.example.EcommerceFinal.entities.User;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class UserController {

    @Autowired
    private UserSer seru;

    @PostMapping("/save")
    public ResponseEntity<?> saveUser(@RequestBody @Valid User u) {
        System.out.println("User registration data: " + u.getName() + ", " + u.getEmail() + ", pwd: " + u.getPassword() + ", cnfPwd: " + u.getCnfPassword());

        try {
            User existing = seru.ckUser(u.getEmail());
            if (existing != null) {
                return ResponseEntity.badRequest().body(Map.of("message", "User already exists"));
            }

            if (u.getPassword() == null || u.getPassword().isBlank() || !u.getPassword().equals(u.getCnfPassword())) {
                return ResponseEntity.badRequest().body(Map.of("message", "Password mismatch"));
            }

            u.setRegisteredAt(LocalDateTime.now());
            seru.saveUserData(u);

            return ResponseEntity.ok(Map.of(
                "message", "User registered successfully",
                "user", u
            ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/login")//A session is a server-side mechanism to store user-specific data (like login status, preferences) across multiple requests
    public ResponseEntity<?> login(@RequestBody Login request, HttpSession session) {
        System.out.println("Login request received for email: " + request.getEmail());

        if (request.getEmail() == null || request.getEmail().isBlank() ||
            request.getPassword() == null || request.getPassword().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email or password missing"));
        }

        User user = seru.get(request.getEmail());
        if (user == null) {
            System.out.println("User not found for email: " + request.getEmail());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Invalid credentials"));
        }

        System.out.println("User found. Stored password: [" + user.getPassword() + "], Input password: [" + request.getPassword() + "]");

        if (user.getPassword().equals(request.getPassword())) {
            user.setLastLoginAt(LocalDateTime.now());
            seru.saveUserData(user);

            session.setAttribute("user", user);

            return ResponseEntity.ok(Map.of(
                "user", user,
                "lastLoginAt", user.getLastLoginAt()
            ));
        } else {
            System.out.println("Password mismatch");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Invalid credentials"));
        }
    }

    @GetMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(HttpSession session) {
        session.invalidate();//This effectively deletes the session on the server side, ensuring that all session data is cleared.
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }
}
