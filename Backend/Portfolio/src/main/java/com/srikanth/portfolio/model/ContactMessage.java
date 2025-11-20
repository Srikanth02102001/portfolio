package com.srikanth.portfolio.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(name="contact_messages")
public class ContactMessage {
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
	    
	    @NotBlank(message = "Name is required")
	    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
	    @Column(nullable = false)
	    private String name;
	    
	    @NotBlank(message = "Email is required")
	    @Email(message = "Please provide a valid email address")
	    @Column(nullable = false)
	    private String email;
	    
	    @NotBlank(message = "Message is required")
	    @Size(min = 10, max = 1000, message = "Message must be between 10 and 1000 characters")
	    @Column(nullable = false, length = 1000)
	    private String message;
	    
	    @Column(name = "created_at")
	    private LocalDateTime createdAt;
	    
	    @Column(name = "email_sent_status")
	    private String emailSentStatus = "PENDING"; // PENDING, SUCCESS, FAILED
	    
	    @PrePersist
	    protected void onCreate() {
	        createdAt = LocalDateTime.now();
	    }
	    
	    // Constructors
	    public ContactMessage() {}
	    
	    public ContactMessage(String name, String email, String message) {
	        this.name = name;
	        this.email = email;
	        this.message = message;
	    }
	    
	    // Getters and Setters
	    public Long getId() { return id; }
	    public void setId(Long id) { this.id = id; }
	    
	    public String getName() { return name; }
	    public void setName(String name) { this.name = name; }
	    
	    public String getEmail() { return email; }
	    public void setEmail(String email) { this.email = email; }
	    
	    public String getMessage() { return message; }
	    public void setMessage(String message) { this.message = message; }
	    
	    public LocalDateTime getCreatedAt() { return createdAt; }
	    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
	    
	    public String getEmailSentStatus() { return emailSentStatus; }
	    public void setEmailSentStatus(String emailSentStatus) { this.emailSentStatus = emailSentStatus; }
}
