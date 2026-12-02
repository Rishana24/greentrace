package com.example.demo.dto;

import java.time.LocalDate;

public class ActivityRequestDTO {
   private Long factorId;
   private Double quantity;
   private LocalDate recordDate;
   private String notes;

   public Long getFactorId() {
      return this.factorId;
   }

   public void setFactorId(Long factorId) {
      this.factorId = factorId;
   }

   public Double getQuantity() {
      return this.quantity;
   }

   public void setQuantity(Double quantity) {
      this.quantity = quantity;
   }

   public LocalDate getRecordDate() {
      return this.recordDate;
   }

   public void setRecordDate(LocalDate recordDate) {
      this.recordDate = recordDate;
   }

   public String getNotes() {
      return this.notes;
   }

   public void setNotes(String notes) {
      this.notes = notes;
   }

   public ActivityRequestDTO(Long factorId, Double quantity, LocalDate recordDate, String notes) {
      this.factorId = factorId;
      this.quantity = quantity;
      this.recordDate = recordDate;
      this.notes = notes;
   }

   public ActivityRequestDTO() {
   }
}
