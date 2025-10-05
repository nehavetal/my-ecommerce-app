package com.example.EcommerceFinal.Controller;

import com.example.EcommerceFinal.Services.EmailService;
import com.example.EcommerceFinal.Services.OtpService;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class OtpController {

    @Autowired
    private OtpService otpService;

    @Autowired
    private EmailService emailService;

    @PostMapping("/generateOtp")
    public ResponseEntity<?> generateOtp(
            @RequestParam @Email(message = "Invalid email format") @NotBlank(message = "Email is required") String email) {
        try {
            String otp = otpService.generateOtp(email);

            String subject = "Your OTP for Payment Verification";
            String body = "Hello,\n\n" +
                    "Your OTP for payment verification is: " + otp + "\n\n" +
                    "This OTP is valid for 5 minutes.\n" +
                    "Please do not share it with anyone.\n\n" +
                    "Thanks,\n" +
                    "TrendyBazaar Team";

            emailService.sendEmail(email, subject, body);
            return ResponseEntity.ok("OTP sent to email ✅");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Failed to send OTP ❌");
        }
    }

    @PostMapping("/verifyOtp")
    public ResponseEntity<?> verifyOtp(
            @RequestParam @Email(message = "Invalid email format") @NotBlank(message = "Email is required") String email,
            @RequestParam @NotBlank(message = "OTP is required") String otp) {
        boolean verified = otpService.verifyOtp(email, otp);
        if (verified) {
            return ResponseEntity.ok("OTP verified ✅");
        } else {
            return ResponseEntity.badRequest().body("Invalid or expired OTP ❌");
        }
    }
}
