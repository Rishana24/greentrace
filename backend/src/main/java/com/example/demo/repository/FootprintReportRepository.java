// package com.example.demo.repository;

// import com.example.demo.model.FootprintReport;
// import java.util.List;
// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.stereotype.Repository;

// @Repository
// public interface FootprintReportRepository extends JpaRepository<FootprintReport, Long> {
//    List<FootprintReport> findByOrganizationId(Long orgId);

//    List<FootprintReport> findByStatus(FootprintReport.ReportStatus status);
// }
package com.example.demo.repository;

import com.example.demo.model.FootprintReport;
import com.example.demo.model.FootprintReport.ReportStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FootprintReportRepository
        extends JpaRepository<FootprintReport, Long> {

    List<FootprintReport> findByOrganizationId(Long orgId);

    List<FootprintReport> findByStatus(ReportStatus status);
}