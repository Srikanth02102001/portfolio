package com.srikanth.portfolio.controller;

import java.util.HashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.srikanth.portfolio.model.ContactMessage;
import com.srikanth.portfolio.repoo.ContactMessageRepository;
import com.srikanth.portfolio.service.EmailService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins ="*")
public class ContactController {
	  private static final Logger logger = LoggerFactory.getLogger(ContactController.class);
	    
	    @Autowired
	    private ContactMessageRepository contactMessageRepository;
	    
	    @Autowired
	    private EmailService emailService;
	    
	    @PostMapping("/send")
	    public ResponseEntity<Map<String, Object>> sendContactMessage(
	            @Valid @RequestBody ContactMessage contactMessage) {
	        
	        Map<String, Object> response = new HashMap<>();
	        
	        try {
	            logger.info("Processing contact message from: {}", contactMessage.getEmail());
	            
	            // Send emails first
	            boolean emailSent = emailService.sendContactNotification(
	                contactMessage.getName(),
	                contactMessage.getEmail(),
	                contactMessage.getMessage()
	            );
	            
	            // Update status based on email sending result
	            contactMessage.setEmailSentStatus(emailSent ? "SUCCESS" : "FAILED");
	            
	            // Save to database
	            ContactMessage savedMessage = contactMessageRepository.save(contactMessage);
	            logger.info("Contact message saved with ID: {}", savedMessage.getId());
	            
	            if (emailSent) {
	                response.put("status", "success");
	                response.put("message", "Thank you " + contactMessage.getName() + "! Your message has been sent successfully. You should receive a confirmation email shortly.");
	                response.put("messageId", savedMessage.getId());
	                return ResponseEntity.ok(response);
	            } else {
	                response.put("status", "partial_success");
	                response.put("message", "Your message has been saved, but there was an issue sending the email notifications. We will still review your message and get back to you.");
	                response.put("messageId", savedMessage.getId());
	                return ResponseEntity.ok(response);
	            }
	            
	        } catch (Exception e) {
	            logger.error("Error processing contact message from: {}", contactMessage.getEmail(), e);
	            
	            response.put("status", "error");
	            response.put("message", "Sorry, there was an error processing your message. Please try again or contact us directly.");
	            return ResponseEntity.internalServerError().body(response);
	        }
	    }
	    
	    @GetMapping("/health")
	    public ResponseEntity<Map<String, String>> healthCheck() {
	        Map<String, String> response = new HashMap<>();
	        response.put("status", "UP");
	        response.put("service", "Contact Service");
	        response.put("timestamp", java.time.LocalDateTime.now().toString());
	        return ResponseEntity.ok(response);
	    }
}
