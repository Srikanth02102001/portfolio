package com.srikanth.portfolio.service;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
	  private static final org.slf4j.Logger logger = org.slf4j.LoggerFactory.getLogger(EmailService.class);
	    
	    @Autowired
	    private JavaMailSender mailSender;
	    
	    @Value("${portfolio.email.from}")
	    private String fromEmail;
	    
	    @Value("${portfolio.email.to}")
	    private String toEmail;
	    
	    @Value("${portfolio.owner.name:Portfolio Owner}")
	    private String ownerName;
	    
	    public boolean sendContactNotification(String senderName, String senderEmail, String message) {
	        try {
	            // Send notification email to portfolio owner
	            sendOwnerNotification(senderName, senderEmail, message);
	            
	            // Send confirmation email to the person who contacted
	            sendSenderConfirmation(senderName, senderEmail, message);
	            
	            logger.info("Contact emails sent successfully for sender: {}", senderEmail);
	            return true;
	            
	        } catch (Exception e) {
	            logger.error("Failed to send contact emails for sender: {}", senderEmail, e);
	            return false;
	        }
	    }
	    
	    private void sendOwnerNotification(String senderName, String senderEmail, String message) {
	        SimpleMailMessage ownerMessage = new SimpleMailMessage();
	        ownerMessage.setFrom(fromEmail);
	        ownerMessage.setTo(toEmail);
	        ownerMessage.setSubject("New Contact Message from " + senderName + " - Portfolio Website");

	        String emailBody = String.format(
	            "You have received a new message from your portfolio contact form.\n\n" +
	            "Contact Details:\n" +
	            "Name: %s\n" +
	            "Email: %s\n" +
	            "Date: %s\n\n" +
	            "Message:\n%s\n\n" +
	            "You can reply directly to this email or contact %s at %s.\n\n" +
	            "Best regards,\n" +
	            "Portfolio Contact System",
	            senderName, senderEmail, java.time.LocalDateTime.now().toString(),
	            message, senderName, senderEmail
	        );

	        ownerMessage.setText(emailBody);
	        ownerMessage.setReplyTo(senderEmail);

	        mailSender.send(ownerMessage);
	        logger.info("Owner notification sent successfully");
	    }

	    
	    private void sendSenderConfirmation(String senderName, String senderEmail, String message) {
	        SimpleMailMessage confirmationMessage = new SimpleMailMessage();
	        confirmationMessage.setFrom(fromEmail);
	        confirmationMessage.setTo(senderEmail);
	        confirmationMessage.setSubject("Thank you for contacting me - Message Received!");

	        String emailBody = String.format(
	            "Hi %s,\n\n" +
	            "Thank you for reaching out through my portfolio website. I have received your message and wanted to confirm that it was delivered successfully.\n\n" +
	            "Your Message:\n" +
	            "%s\n\n" +
	            "I appreciate you taking the time to contact me. I will review your message and get back to you within 24–48 hours.\n\n" +
	            "If you need to share anything additional, feel free to reply directly to this email.\n\n" +
	            "Best regards,\n" +
	            "%s\n\n" +
	            "This is an automated confirmation email.",
	            senderName, message, ownerName
	        );

	        confirmationMessage.setText(emailBody);
	        mailSender.send(confirmationMessage);
	        logger.info("Sender confirmation sent successfully to: {}", senderEmail);
	    }

}
