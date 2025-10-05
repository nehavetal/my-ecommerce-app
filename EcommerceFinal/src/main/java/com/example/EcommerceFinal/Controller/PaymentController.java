package com.example.EcommerceFinal.Controller;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;

import jakarta.annotation.PostConstruct;
import jakarta.validation.constraints.Min;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/payment")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {

    private RazorpayClient razorpayClient;

    @Value("${razorpay.key_id}")
    private String keyId;

    @Value("${razorpay.key_secret}")
    private String keySecret;

    @PostConstruct
    public void init() {
        try {
            razorpayClient = new RazorpayClient(keyId.trim(), keySecret.trim());
        } catch (RazorpayException e) {
            System.err.println("Error initializing RazorpayClient: " + e.getMessage());
        }
    }

    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestParam("amount") @Min(value = 1, message = "Amount must be positive") double amountInRupees) {
        if (razorpayClient == null) {
            return ResponseEntity.status(500).body(Map.of("error", "Razorpay client not initialized"));
        }

        try {
            int amountInPaise = (int) Math.round(amountInRupees * 100);

            Map<String, Object> options = new HashMap<>();
            options.put("amount", amountInPaise);
            options.put("currency", "INR");
            options.put("receipt", "txn_" + System.currentTimeMillis());
            options.put("payment_capture", 1);

            JSONObject optionsJson = new JSONObject(options);
            Order order = razorpayClient.Orders.create(optionsJson);

            Map<String, Object> response = new HashMap<>();
            response.put("orderId", order.get("id"));
            response.put("amount", order.get("amount"));
            response.put("currency", order.get("currency"));
            response.put("key", keyId);

            return ResponseEntity.ok(response);

        } catch (RazorpayException e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body(Map.of(
                    "error", "Razorpay order creation failed",
                    "details", e.getMessage()
            ));
        }
    }

    @GetMapping("/key")
    public ResponseEntity<Map<String, String>> getKey() {
        return ResponseEntity.ok(Map.of("key", keyId));
    }
}
