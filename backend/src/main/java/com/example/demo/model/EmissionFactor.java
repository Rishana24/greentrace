package com.example.demo.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(
   name = "emission_factors"
)
public class EmissionFactor {
   @Id
   @GeneratedValue(
      strategy = GenerationType.IDENTITY
   )
   private Long id;
   @Column(
      nullable = false
   )
   private @NotBlank String category;
   @Column(
      nullable = false
   )
   private @NotBlank String activityType;
   private String unit;
   private Double kgCo2PerUnit;
   private Integer effectiveYear;

   public Long getId() {
      return this.id;
   }

   public void setId(Long id) {
      this.id = id;
   }

   public String getCategory() {
      return this.category;
   }

   public void setCategory(String category) {
      this.category = category;
   }

   public String getActivityType() {
      return this.activityType;
   }

   public void setActivityType(String activityType) {
      this.activityType = activityType;
   }

   public String getUnit() {
      return this.unit;
   }

   public void setUnit(String unit) {
      this.unit = unit;
   }

   public Double getKgCo2PerUnit() {
      return this.kgCo2PerUnit;
   }

   public void setKgCo2PerUnit(Double kgCo2PerUnit) {
      this.kgCo2PerUnit = kgCo2PerUnit;
   }

   public Integer getEffectiveYear() {
      return this.effectiveYear;
   }

   public void setEffectiveYear(Integer effectiveYear) {
      this.effectiveYear = effectiveYear;
   }

   public EmissionFactor(Long id, @NotBlank String category, @NotBlank String activityType, String unit, Double kgCo2PerUnit, Integer effectiveYear) {
      this.id = id;
      this.category = category;
      this.activityType = activityType;
      this.unit = unit;
      this.kgCo2PerUnit = kgCo2PerUnit;
      this.effectiveYear = effectiveYear;
   }

   public EmissionFactor() {
   }
}
