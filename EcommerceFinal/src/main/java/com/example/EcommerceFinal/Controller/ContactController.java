package com.example.EcommerceFinal.Controller;

import com.example.EcommerceFinal.Services.ContactService;
import com.example.EcommerceFinal.entities.ContactMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/contact")
@CrossOrigin(origins = "http://localhost:3000") 
public class ContactController {

    @Autowired
    private ContactService contactService;

    @PostMapping("/saveMessage")
    public ResponseEntity<ContactMessage> saveMessage(@RequestBody @Valid ContactMessage message) {
        ContactMessage saved = contactService.saveMessage(message);
        return ResponseEntity.ok(saved);
    }
}
