package de.bht.quickshare;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/** Starts the Spring Boot REST backend for BHT QuickShare. */
@SpringBootApplication
public class QuickShareApplication {
    public static void main(String[] args) {
        SpringApplication.run(QuickShareApplication.class, args);
    }
}
