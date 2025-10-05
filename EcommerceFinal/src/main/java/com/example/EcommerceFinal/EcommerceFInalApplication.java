package com.example.EcommerceFinal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@SpringBootApplication
public class EcommerceFInalApplication {

    private static final Logger logger = LoggerFactory.getLogger(EcommerceFInalApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(EcommerceFInalApplication.class, args);
        
    }

    public void logMemory() {
        long maxMemory = Runtime.getRuntime().maxMemory() / (1024 * 1024);
        logger.info("Max JVM memory: {} MB", maxMemory);
    }
}
