package com.example.demo.controller;

import com.example.demo.model.EmissionFactor;
import com.example.demo.service.FactorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/api/factors"})
public class FactorController {

   private FactorService factorService;

   public FactorController() {
   }

   @Autowired
   public FactorController(FactorService factorService) {
      this.factorService = factorService;
   }

   @GetMapping
   public ResponseEntity<Page<EmissionFactor>> getAll(
         @RequestParam(required = false) String category,
         @ParameterObject Pageable pageable) {

      return ResponseEntity.ok(factorService.getFactors(category, pageable));
   }

   @PostMapping
   @PreAuthorize("hasAuthority('ROLE_SYSTEM_GOVERNOR')")
   public ResponseEntity<EmissionFactor> create(@RequestBody EmissionFactor factor) {
      EmissionFactor saved = this.factorService.saveFactor(factor);
      return ResponseEntity.ok(saved);
   }

   @PutMapping({"/{id}"})
   @PreAuthorize("hasAuthority('ROLE_SYSTEM_GOVERNOR')")
   public ResponseEntity<EmissionFactor> update(@PathVariable Long id, @RequestBody EmissionFactor factor) {
      return ResponseEntity.ok(this.factorService.updateFactor(id, factor));
   }

   @DeleteMapping({"/{id}"})
   @PreAuthorize("hasAuthority('ROLE_SYSTEM_GOVERNOR')")
   public ResponseEntity<Void> delete(@PathVariable Long id) {
      this.factorService.deleteFactor(id);
      return ResponseEntity.noContent().build();
   }
}