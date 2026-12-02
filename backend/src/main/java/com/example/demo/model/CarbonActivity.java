package com.example.demo.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDate;

@Entity
@Table(
   name = "carbon_activities"
)
public class CarbonActivity {
   @Id
   @GeneratedValue(
      strategy = GenerationType.IDENTITY
   )
   private Long id;
   @ManyToOne
   @JoinColumn(
      name = "organization_id"
   )
   private Organization organization;
   @ManyToOne
   @JoinColumn(
      name = "factor_id"
   )
   private EmissionFactor factor;
   private Double quantity;
   private Double calculatedCo2;
   private LocalDate recordDate;
   private String notes;

   public Long getId() {
      return this.id;
   }

   public void setId(Long id) {
      this.id = id;
   }

   public Organization getOrganization() {
      return this.organization;
   }

   public void setOrganization(Organization organization) {
      this.organization = organization;
   }

   public EmissionFactor getFactor() {
      return this.factor;
   }

   public void setFactor(EmissionFactor factor) {
      this.factor = factor;
   }

   public Double getQuantity() {
      return this.quantity;
   }

   public void setQuantity(Double quantity) {
      this.quantity = quantity;
   }

   public Double getCalculatedCo2() {
      return this.calculatedCo2;
   }

   public void setCalculatedCo2(Double calculatedCo2) {
      this.calculatedCo2 = calculatedCo2;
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

   public CarbonActivity(Long id, Organization organization, EmissionFactor factor, Double quantity, Double calculatedCo2, LocalDate recordDate, String notes) {
      this.id = id;
      this.organization = organization;
      this.factor = factor;
      this.quantity = quantity;
      this.calculatedCo2 = calculatedCo2;
      this.recordDate = recordDate;
      this.notes = notes;
   }

   public CarbonActivity() {
   }
}
