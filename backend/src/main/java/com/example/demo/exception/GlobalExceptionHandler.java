
package com.example.demo.exception;

import java.util.HashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {
   public GlobalExceptionHandler() {
   }

   @ExceptionHandler({ResourceNotFoundException.class})
   public ResponseEntity<Map<String, String>> handleResourceNotFound(ResourceNotFoundException ex) {
      Map<String, String> response = new HashMap();
      response.put("message", ex.getMessage());
      return new ResponseEntity(response, HttpStatus.NOT_FOUND);
   }

   @ExceptionHandler({UnauthorizedException.class})
   public ResponseEntity<Map<String, String>> handleUnauthorized(UnauthorizedException ex) {
      Map<String, String> response = new HashMap();
      response.put("message", ex.getMessage());
      return new ResponseEntity(response, HttpStatus.UNAUTHORIZED);
   }

   @ExceptionHandler({BusinessValidationException.class})
   public ResponseEntity<Map<String, String>> handleBusinessValidation(BusinessValidationException ex) {
      Map<String, String> response = new HashMap();
      response.put("message", ex.getMessage());
      return new ResponseEntity(response, HttpStatus.BAD_REQUEST);
   }
}
