// package com.example.demo.dto;

// public class AuditReviewDTO {
//    private String status;
//    private String notes;

//    public AuditReviewDTO() {
//    }

//    public AuditReviewDTO(String status, String notes) {
//       this.status = status;
//       this.notes = notes;
//    }

//    public String getStatus() {
//       return this.status;
//    }

//    public void setStatus(String status) {
//       this.status = status;
//    }

//    public String getNotes() {
//       return this.notes;
//    }

//    public void setNotes(String notes) {
//       this.notes = notes;
//    }
// }

package com.example.demo.dto;

import com.example.demo.model.FootprintReport;

public class AuditReviewDTO {
   private FootprintReport.ReportStatus status;
   private String notes;

   public AuditReviewDTO() {
   }

   public AuditReviewDTO(FootprintReport.ReportStatus status, String notes) {
      this.status = status;
      this.notes = notes;
   }

   public FootprintReport.ReportStatus getStatus() {
      return this.status;
   }

   public void setStatus(FootprintReport.ReportStatus status) {
      this.status = status;
   }

   public String getNotes() {
      return this.notes;
   }

   public void setNotes(String notes) {
      this.notes = notes;
   }
}