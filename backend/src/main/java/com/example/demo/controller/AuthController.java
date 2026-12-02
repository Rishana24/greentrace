package com.example.demo.controller;

import com.example.demo.dto.AuthRequestDTO;
import com.example.demo.dto.AuthResponseDTO;
import com.example.demo.dto.RegisterDTO;
import com.example.demo.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/api/auth"})
public class AuthController {
   private AuthService authService;

   public AuthController() {
   }

   @Autowired
   public AuthController(AuthService authService) {
      this.authService = authService;
   }

   @PostMapping({"/login"})
   public ResponseEntity<AuthResponseDTO> login(@RequestBody AuthRequestDTO request) {
      return ResponseEntity.ok(this.authService.login(request));
   }

   @PostMapping({"/register"})
   public ResponseEntity<AuthResponseDTO> register(@RequestBody RegisterDTO request) {
      return ResponseEntity.ok(this.authService.register(request));
   }
}
