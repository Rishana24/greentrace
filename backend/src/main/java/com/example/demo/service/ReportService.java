package com.example.demo.service;

import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.model.CarbonActivity;
import com.example.demo.model.FootprintReport;
import com.example.demo.model.FootprintReport.ReportStatus;
import com.example.demo.model.Organization;
import com.example.demo.repository.CarbonActivityRepository;
import com.example.demo.repository.FootprintReportRepository;
import com.example.demo.repository.OrganizationRepository;

import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReportService {

    private final FootprintReportRepository reportRepository;
    private final CarbonActivityRepository activityRepository;
    private final OrganizationRepository organizationRepository;

    public ReportService(
            FootprintReportRepository reportRepository,
            CarbonActivityRepository activityRepository,
            OrganizationRepository organizationRepository) {

        this.reportRepository = reportRepository;
        this.activityRepository = activityRepository;
        this.organizationRepository = organizationRepository;
    }

    /*
     * Get all reports belonging to an organization
     */
    public List<FootprintReport> getReportsByOrganization(Long orgId) {

        return reportRepository.findByOrganizationId(orgId);
    }

    /*
     * Get a single report
     */
    public FootprintReport getReportById(Long id) {

        return reportRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Report not found"));
    }

    /*
     * Generate report for a particular organization and year.
     *
     * Only activities belonging to the selected year
     * are included in the total CO2 calculation.
     */
    public FootprintReport generateReport(
            Long orgId,
            Integer year) {

        /*
         * Find organization
         */
        Organization organization =
                organizationRepository.findById(orgId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Organization not found"));

        /*
         * Get all activities of the organization
         */
        List<CarbonActivity> activities =
                activityRepository
                        .findByOrganizationId(
                                orgId,
                                Pageable.unpaged())
                        .getContent();

        /*
         * Calculate CO2 only for the selected year
         */
        double totalEmission = activities.stream()

                .filter(activity ->
                        activity.getRecordDate() != null
                        && activity.getRecordDate().getYear() == year)

                .map(CarbonActivity::getCalculatedCo2)

                .filter(value -> value != null)

                .mapToDouble(Double::doubleValue)

                .sum();

        /*
         * Create report
         */
        FootprintReport report = new FootprintReport();

        report.setOrganization(organization);

        report.setReportingYear(year);

        report.setReportPeriod(String.valueOf(year));

        report.setTotalKgCo2(totalEmission);

        report.setGeneratedAt(LocalDateTime.now());

        report.setStatus(ReportStatus.PENDING);

        /*
         * Save report
         */
        return reportRepository.save(report);
    }

    /*
     * Submit report
     */
    public FootprintReport submitReport(Long reportId) {

        FootprintReport report =
                reportRepository.findById(reportId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Report not found"));

        report.setStatus(ReportStatus.SUBMITTED);

        return reportRepository.save(report);
    }

    /*
     * Get pending reports
     */
    public List<FootprintReport> getPendingReports() {

        return reportRepository.findByStatus(
                ReportStatus.PENDING);
    }

    /*
     * Delete report
     */
    public void deleteReport(Long reportId) {

        FootprintReport report =
                reportRepository.findById(reportId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Report not found"));

        reportRepository.delete(report);
    }
}
// package com.example.demo.service;

// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.model.CarbonActivity;
// import com.example.demo.model.FootprintReport;
// import com.example.demo.model.FootprintReport.ReportStatus;
// import com.example.demo.model.Organization;
// import com.example.demo.repository.CarbonActivityRepository;
// import com.example.demo.repository.FootprintReportRepository;
// import com.example.demo.repository.OrganizationRepository;

// import org.springframework.data.domain.Pageable;
// import org.springframework.stereotype.Service;

// import java.time.LocalDateTime;
// import java.util.List;

// @Service
// public class ReportService {

//     private final FootprintReportRepository reportRepository;
//     private final CarbonActivityRepository activityRepository;
//     private final OrganizationRepository organizationRepository;

//     public ReportService(
//             FootprintReportRepository reportRepository,
//             CarbonActivityRepository activityRepository,
//             OrganizationRepository organizationRepository) {

//         this.reportRepository = reportRepository;
//         this.activityRepository = activityRepository;
//         this.organizationRepository = organizationRepository;
//     }

//     /*
//      * Get all reports belonging to an organization.
//      */
//     public List<FootprintReport> getReportsByOrganization(Long orgId) {

//         return reportRepository.findByOrganizationId(orgId);
//     }

//     /*
//      * Get a report by ID.
//      */
//     public FootprintReport getReportById(Long id) {

//         return reportRepository.findById(id)
//                 .orElseThrow(
//                         () -> new ResourceNotFoundException(
//                                 "Report not found"
//                         )
//                 );
//     }

//     /*
//      * Generate a report for an organization and year.
//      *
//      * Total CO2 is calculated by adding calculatedCo2
//      * from the organization's carbon activities.
//      */
//     public FootprintReport generateReport(
//             Long orgId,
//             Integer year) {

//         Organization organization =
//                 organizationRepository.findById(orgId)
//                         .orElseThrow(
//                                 () -> new ResourceNotFoundException(
//                                         "Organization not found"
//                                 )
//                         );

//         List<CarbonActivity> activities =
//                 activityRepository
//                         .findByOrganizationId(
//                                 orgId,
//                                 Pageable.unpaged()
//                         )
//                         .getContent();

//         double totalEmission = activities.stream()
//                 .map(CarbonActivity::getCalculatedCo2)
//                 .filter(value -> value != null)
//                 .mapToDouble(Double::doubleValue)
//                 .sum();

//         FootprintReport report =
//                 new FootprintReport();

//         report.setOrganization(organization);

//         report.setReportingYear(year);

//         report.setReportPeriod(
//                 String.valueOf(year)
//         );

//         report.setTotalKgCo2(totalEmission);

//         report.setGeneratedAt(
//                 LocalDateTime.now()
//         );

//         /*
//          * Newly generated reports are pending
//          * until submitted.
//          */
//         report.setStatus(
//                 ReportStatus.PENDING
//         );

//         return reportRepository.save(report);
//     }

//     /*
//      * Submit a report.
//      *
//      * PENDING -> SUBMITTED
//      */
//     public FootprintReport submitReport(Long id) {

//         FootprintReport report =
//                 reportRepository.findById(id)
//                         .orElseThrow(
//                                 () -> new ResourceNotFoundException(
//                                         "Report not found"
//                                 )
//                         );

//         report.setStatus(
//                 ReportStatus.SUBMITTED
//         );

//         return reportRepository.save(report);
//     }

//     /*
//      * Get pending reports.
//      */
//     public List<FootprintReport> getPendingReports() {

//         return reportRepository.findByStatus(
//                 ReportStatus.PENDING
//         );
//     }

//     /*
//      * Delete report.
//      */
//     public void deleteReport(Long id) {

//         FootprintReport report =
//                 reportRepository.findById(id)
//                         .orElseThrow(
//                                 () -> new ResourceNotFoundException(
//                                         "Report not found"
//                                 )
//                         );

//         reportRepository.delete(report);
//     }
// }