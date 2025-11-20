package com.srikanth.portfolio.exception;


import java.util.HashMap;
import java.util.Map;

import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {
	  private static final org.slf4j.Logger logger = LoggerFactory.getLogger(GlobalExceptionHandler.class);
	    
	    @ExceptionHandler(MethodArgumentNotValidException.class)
	    public ResponseEntity<Map<String, Object>> handleValidationExceptions(
	            MethodArgumentNotValidException ex) {
	        
	        Map<String, Object> response = new HashMap<>();
	        Map<String, String> errors = new HashMap<>();
	        
	        ex.getBindingResult().getAllErrors().forEach((error) -> {
	            String fieldName = ((FieldError) error).getField();
	            String errorMessage = error.getDefaultMessage();
	            errors.put(fieldName, errorMessage);
	        });
	        
	        response.put("status", "validation_error");
	        response.put("message", "Please check the form fields and try again.");
	        response.put("errors", errors);
	        
	        logger.warn("Validation error occurred: {}", errors);
	        
	        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
	    }
	    
	    @ExceptionHandler(Exception.class)
	    public ResponseEntity<Map<String, String>> handleGenericException(Exception ex) {
	        Map<String, String> response = new HashMap<>();
	        response.put("status", "error");
	        response.put("message", "An unexpected error occurred. Please try again later.");
	        
	        logger.error("Unexpected error occurred", ex);
	        
	        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
	    }
}
