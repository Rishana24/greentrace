package com.example.demo.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(
   name = "organizations"
)
public class Organization {
   @Id
   @GeneratedValue(
      strategy = GenerationType.IDENTITY
   )
   private Long id;
   private String name;
   private String industrySector;
   private String region;
   private Integer employeeCount;

   public Long getId() {
      return this.id;
   }

   public void setId(Long id) {
      this.id = id;
   }

   public String getName() {
      return this.name;
   }

   public void setName(String name) {
      this.name = name;
   }

   public String getIndustrySector() {
      return this.industrySector;
   }

   public void setIndustrySector(String industrySector) {
      this.industrySector = industrySector;
   }

   public String getRegion() {
      return this.region;
   }

   public void setRegion(String region) {
      this.region = region;
   }

   public Integer getEmployeeCount() {
      return this.employeeCount;
   }

   public void setEmployeeCount(Integer employeeCount) {
      this.employeeCount = employeeCount;
   }

   public Organization(Long id, String name, String industrySector, String region, Integer employeeCount) {
      this.id = id;
      this.name = name;
      this.industrySector = industrySector;
      this.region = region;
      this.employeeCount = employeeCount;
   }

   public Organization() {
   }
}
