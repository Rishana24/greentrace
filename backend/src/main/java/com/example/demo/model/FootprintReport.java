// package com.example.demo.model;

// import jakarta.persistence.Entity;
// import jakarta.persistence.EnumType;
// import jakarta.persistence.Enumerated;
// import jakarta.persistence.GeneratedValue;
// import jakarta.persistence.GenerationType;
// import jakarta.persistence.Id;
// import jakarta.persistence.JoinColumn;
// import jakarta.persistence.ManyToOne;
// import jakarta.persistence.Table;
// import java.time.LocalDateTime;

// @Entity
// @Table(
//    name = "footprint_reports"
// )
// public class FootprintReport {

//    public enum ReportStatus {
//       PENDING,
//       SUBMITTED,
//       APPROVED,
//       REJECTED
//    }

//    @Id
//    @GeneratedValue(
//       strategy = GenerationType.IDENTITY
//    )
//    private Long id;
//    @ManyToOne
//    @JoinColumn(
//       name = "organization_id"
//    )
//    private Organization organization;
//    private Double totalKgCo2;
//    private String reportPeriod;
//    private Integer reportingYear;

//    @Enumerated(EnumType.STRING)
//    private ReportStatus status;

//    private LocalDateTime generatedAt;

//    public Long getId() {
//       return this.id;
//    }

//    public void setId(Long id) {
//       this.id = id;
//    }

//    public Organization getOrganization() {
//       return this.organization;
//    }

//    public void setOrganization(Organization organization) {
//       this.organization = organization;
//    }

//    public Double getTotalKgCo2() {
//       return this.totalKgCo2;
//    }

//    public void setTotalKgCo2(Double totalKgCo2) {
//       this.totalKgCo2 = totalKgCo2;
//    }

//    public String getReportPeriod() {
//       return this.reportPeriod;
//    }

//    public void setReportPeriod(String reportPeriod) {
//       this.reportPeriod = reportPeriod;
//    }

//    public Integer getReportingYear() {
//       return this.reportingYear;
//    }

//    public void setReportingYear(Integer reportingYear) {
//       this.reportingYear = reportingYear;
//    }

//    public ReportStatus getStatus() {
//       return this.status;
//    }

//    public void setStatus(ReportStatus status) {
//       this.status = status;
//    }

//    public LocalDateTime getGeneratedAt() {
//       return this.generatedAt;
//    }

//    public void setGeneratedAt(LocalDateTime generatedAt) {
//       this.generatedAt = generatedAt;
//    }

//    public FootprintReport(Long id, Organization organization, Double totalKgCo2, String reportPeriod, ReportStatus status, LocalDateTime generatedAt) {
//       this.id = id;
//       this.organization = organization;
//       this.totalKgCo2 = totalKgCo2;
//       this.reportPeriod = reportPeriod;
//       this.status = status;
//       this.generatedAt = generatedAt;
//    }

//    public FootprintReport() {
//    }
// }

package com.example.demo.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "footprint_reports")
public class FootprintReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "organization_id")
    private Organization organization;

    private Integer reportingYear;

    private Double totalKgCo2;

    private String reportPeriod;

    @Enumerated(EnumType.STRING)
    private ReportStatus status;

    private LocalDateTime generatedAt;

    public enum ReportStatus {
        PENDING,
        SUBMITTED
    }

    public FootprintReport() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Organization getOrganization() {
        return organization;
    }

    public void setOrganization(Organization organization) {
        this.organization = organization;
    }

    public Integer getReportingYear() {
        return reportingYear;
    }

    public void setReportingYear(Integer reportingYear) {
        this.reportingYear = reportingYear;
    }

    public Double getTotalKgCo2() {
        return totalKgCo2;
    }

    public void setTotalKgCo2(Double totalKgCo2) {
        this.totalKgCo2 = totalKgCo2;
    }

    public String getReportPeriod() {
        return reportPeriod;
    }

    public void setReportPeriod(String reportPeriod) {
        this.reportPeriod = reportPeriod;
    }

    public ReportStatus getStatus() {
        return status;
    }

    public void setStatus(ReportStatus status) {
        this.status = status;
    }

    public LocalDateTime getGeneratedAt() {
        return generatedAt;
    }

    public void setGeneratedAt(LocalDateTime generatedAt) {
        this.generatedAt = generatedAt;
    }
}