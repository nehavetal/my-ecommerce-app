package com.example.EcommerceFinal.Services;

import com.example.EcommerceFinal.Repos.OtpRepository;
import com.example.EcommerceFinal.entities.Otp;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.LocalDateTime;
import java.util.Random;

@Service
public class OtpService {

    private static final Logger logger = LoggerFactory.getLogger(OtpService.class);

    @Autowired
    private OtpRepository otpRepository;

    @Value("${otp.expiry}")
    private int otpExpiryMinutes;

    private final Random random = new Random();

    // Generate random OTP internally
    public String generateOtp(String email) {
        if (email == null || email.isBlank()) {
            logger.warn("OTP generation failed: email is blank");
            return null;
        }

        String otp = String.format("%06d", random.nextInt(1_000_000)); // 6-digit OTP
        LocalDateTime expiry = LocalDateTime.now().plusMinutes(otpExpiryMinutes);

        Otp otpEntity = otpRepository.findByEmail(email).orElse(new Otp(email, otp, expiry));
        otpEntity.setOtp(otp);
        otpEntity.setExpiryTime(expiry);
        otpRepository.save(otpEntity);

        logger.info("Generated OTP for {}: {}", email, otp);
        return otp;
    }

    // Verify OTP with transaction
    @Transactional
    public boolean verifyOtp(String email, String otpInput) {
        if (email == null || email.isBlank() || otpInput == null || otpInput.isBlank()) {
            logger.warn("OTP verification failed: email or OTP input is blank");
            return false;
        }

        Otp otpEntity = otpRepository.findByEmail(email).orElse(null);
        if (otpEntity == null) {
            logger.info("No OTP found for {}", email);
            return false;
        }

        if (otpEntity.getExpiryTime().isBefore(LocalDateTime.now())) {
            logger.info("OTP expired for {}", email);
            return false;
        }

        boolean isValid = otpEntity.getOtp().equals(otpInput);
        if (isValid) {
            otpRepository.deleteByEmail(email);
            logger.info("OTP verified and deleted for {}", email);
        } else {
            logger.info("Invalid OTP attempt for {}", email);
        }

        return isValid;
    }
}
