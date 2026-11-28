package com.bank.controller;

import com.bank.dto.ContactRequest;
import com.bank.entity.ContactMessage;
import com.bank.service.ContactService;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin("*")
public class ContactController {

	@Autowired
    private ContactService cs;

    
    @PostMapping
    public ResponseEntity<?> sendMessage(@Valid @RequestBody ContactRequest request) {

        ContactMessage savedMessage = cs.saveMessage(request);

        return ResponseEntity.ok(
                Map.of("message", "Message sent successfully",
                       "id", savedMessage.getId())
        );
    }
}