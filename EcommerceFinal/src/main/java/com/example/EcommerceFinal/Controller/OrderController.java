package com.example.EcommerceFinal.Controller;

import com.example.EcommerceFinal.Services.OrderService;
import com.example.EcommerceFinal.Services.EmailService;
import com.example.EcommerceFinal.entities.Order;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.razorpay.RazorpayClient;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private ObjectMapper objectMapper;

    @Value("${razorpay.key_id}")
    private String razorpayKey;

    @Value("${razorpay.key_secret}")
    private String razorpaySecret;

    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody @Valid Order order) {
        try {
            order.setOrderDate(LocalDateTime.now());

            if (order.getCartObj() != null) {//ObjectMapper: Used for converting between Java objects and JSON. It's used here to map complex objects into their JSON string equivalents.
                order.setCart(objectMapper.writeValueAsString(order.getCartObj()));
            }
            if (order.getPaymentDetailsObj() != null) {
                order.setPaymentDetails(objectMapper.writeValueAsString(order.getPaymentDetailsObj()));
            }

            Order savedOrder = orderService.saveOrder(order);
            sendOrderEmail(savedOrder);

            return ResponseEntity.ok(savedOrder);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/razorpay")
    public ResponseEntity<Map<String, String>> createRazorpayOrder(@RequestBody @Valid Order order) {
        try {
            RazorpayClient client = new RazorpayClient(razorpayKey.trim(), razorpaySecret.trim());

            BigDecimal total = BigDecimal.valueOf(order.getTotal()).multiply(BigDecimal.valueOf(100));
            int amountInPaise = total.intValue();

            JSONObject options = new JSONObject();
            options.put("amount", amountInPaise);
            options.put("currency", "INR");
            options.put("receipt", "order_rcptid_" + System.currentTimeMillis());

            com.razorpay.Order razorpayOrder = client.Orders.create(options);

            order.setOrderDate(LocalDateTime.now());
            if (order.getCartObj() != null) {
                order.setCart(objectMapper.writeValueAsString(order.getCartObj()));
            }
            if (order.getPaymentDetailsObj() != null) {
                order.setPaymentDetails(objectMapper.writeValueAsString(order.getPaymentDetailsObj()));
            }

            Order savedOrder = orderService.saveOrder(order);

            Map<String, String> response = new HashMap<>();
            response.put("orderId", razorpayOrder.get("id"));
            response.put("key", razorpayKey); 
            response.put("id", savedOrder.getId().toString());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(Map.of("error", "Failed to create Razorpay order"));
        }
    }

    @GetMapping
    public ResponseEntity<List<Order>> getOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    private void sendOrderEmail(Order savedOrder) throws Exception {
        String subject = "🛒 Order Confirmation - Order:" + savedOrder.getId();
        StringBuilder body = new StringBuilder();

        body.append("🛒 *Order Confirmation*\n\n");
        body.append("Hi ").append(savedOrder.getUserEmail()).append(" 👋,\n");
        body.append("Your order has been successfully placed! ✅\n\n");
        body.append("📦 *Order Details:*\n");

        double total = 0.0;
        if (savedOrder.getCartObj() != null) {
            List<CartItem> cartItems = objectMapper.convertValue(savedOrder.getCartObj(),
                    new TypeReference<List<CartItem>>() {});
            for (CartItem item : cartItems) {
                body.append("• ").append(item.getName())
                        .append(" x ").append(item.getQty())
                        .append(" = ₹").append(item.getPrice() * item.getQty())
                        .append("\n");
                total += item.getPrice() * item.getQty();
            }
        }

        body.append("\n💰 *Total Amount:* ₹").append(savedOrder.getTotal() > 0 ? savedOrder.getTotal() : total).append("\n");
        body.append("💳 *Payment Method:* ").append(savedOrder.getPaymentMethod()).append("\n\n");
        body.append("📍 We will notify you once your order is shipped.\n");
        body.append("🙏 Thanks for shopping with us!\n");
        body.append("🛍️ TrendyBazar Team");

        emailService.sendEmail(savedOrder.getUserEmail(), subject, body.toString());
    }

    public static class CartItem {
        private String name;
        private int qty;
        private double price;

        public CartItem() {}
        public CartItem(String name, int qty, double price) {
            this.name = name;
            this.qty = qty;
            this.price = price;
        }

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }

        public int getQty() { return qty; }
        public void setQty(int qty) { this.qty = qty; }

        public double getPrice() { return price; }
        public void setPrice(double price) { this.price = price; }
    }
}
