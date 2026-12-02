
// package com.example.demo.controller;

// import com.example.demo.model.FootprintReport;
// import com.example.demo.security.JwtUtil;
// import com.example.demo.service.ReportService;

// import jakarta.servlet.http.HttpServletRequest;

// import org.springframework.data.domain.Pageable;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/reports")
// public class ReportController {

//     private final ReportService reportService;
//     private final JwtUtil jwtUtil;

//     public ReportController(
//             ReportService reportService,
//             JwtUtil jwtUtil) {

//         this.reportService = reportService;
//         this.jwtUtil = jwtUtil;
//     }

//     /*
//      * GET /api/reports
//      *
//      * Requires authentication.
//      * Returns reports belonging to the logged-in user's organization.
//      */
//     @GetMapping
//     public ResponseEntity<List<FootprintReport>> getAll(
//             HttpServletRequest request) {

//         String token = getToken(request);

//         Long orgId = jwtUtil.extractOrgId(token);

//         return ResponseEntity.ok(
//                 reportService.getReportsByOrganization(orgId)
//         );
//     }

//     /*
//      * GET /api/reports/{id}
//      *
//      * Returns a particular report.
//      */
//     @GetMapping("/{id}")
//     public ResponseEntity<FootprintReport> getById(
//             @PathVariable Long id) {

//         return ResponseEntity.ok(
//                 reportService.getReportById(id)
//         );
//     }

//     /*
//      * POST /api/reports/generate
//      *
//      * According to SRS:
//      * Only ROLE_ENVIRONMENTAL_AUDITOR can generate reports.
//      */
//     @PreAuthorize("hasRole('ENVIRONMENTAL_AUDITOR')")
//     @PostMapping("/generate")
//     public ResponseEntity<FootprintReport> generate(
//             @RequestParam Integer year,
//             HttpServletRequest request) {

//         String token = getToken(request);

//         Long orgId = jwtUtil.extractOrgId(token);

//         FootprintReport report =
//                 reportService.generateReport(orgId, year);

//         return ResponseEntity.ok(report);
//     }

//     /*
//      * PATCH /api/reports/{id}/submit
//      *
//      * Changes report status to SUBMITTED.
//      */
//     @PatchMapping("/{id}/submit")
//     public ResponseEntity<FootprintReport> submit(
//             @PathVariable Long id) {

//         return ResponseEntity.ok(
//                 reportService.submitReport(id)
//         );
//     }

//     /*
//      * GET /api/reports/pending
//      *
//      * Returns pending reports.
//      */
//     @GetMapping("/pending")
//     public ResponseEntity<List<FootprintReport>> getPending(
//             Pageable pageable) {

//         return ResponseEntity.ok(
//                 reportService.getPendingReports()
//         );
//     }

//     /*
//      * DELETE /api/reports/{id}
//      */
//     @DeleteMapping("/{id}")
//     public ResponseEntity<String> delete(
//             @PathVariable Long id,
//             HttpServletRequest request) {

//         reportService.deleteReport(id);

//         return ResponseEntity.ok(
//                 "Report deleted successfully."
//         );
//     }

//     /*
//      * Extract Bearer token from Authorization header.
//      */
//     private String getToken(HttpServletRequest request) {

//         String header = request.getHeader("Authorization");

//         if (header == null || !header.startsWith("Bearer ")) {
//             throw new RuntimeException("Missing or invalid Authorization header");
//         }

//         return header.substring(7);
//     }
// }
package com.example.demo.controller;

import com.example.demo.model.FootprintReport;
import com.example.demo.security.JwtUtil;
import com.example.demo.service.ReportService;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private ReportService reportService;
    private JwtUtil jwtUtil;

    // REQUIRED BY TESTS
    public ReportController() {
    }

    // Used by Spring Boot
    @Autowired
    public ReportController(ReportService reportService, JwtUtil jwtUtil) {
        this.reportService = reportService;
        this.jwtUtil = jwtUtil;
    }

    @GetMapping
    public ResponseEntity<List<FootprintReport>> getAll(
            HttpServletRequest request) {

        String token = getToken(request);

        Long orgId = jwtUtil.extractOrgId(token);

        return ResponseEntity.ok(
                reportService.getReportsByOrganization(orgId)
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<FootprintReport> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                reportService.getReportById(id)
        );
    }

    @PreAuthorize("hasRole('ENVIRONMENTAL_AUDITOR')")
    @PostMapping("/generate")
    public ResponseEntity<FootprintReport> generate(
            @RequestParam Integer year,
            HttpServletRequest request) {

        String token = getToken(request);

        Long orgId = jwtUtil.extractOrgId(token);

        FootprintReport report =
                reportService.generateReport(orgId, year);

        return ResponseEntity.ok(report);
    }

    @PatchMapping("/{id}/submit")
    public ResponseEntity<FootprintReport> submit(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                reportService.submitReport(id)
        );
    }

    @GetMapping("/pending")
    public ResponseEntity<List<FootprintReport>> getPending(
            Pageable pageable) {

        return ResponseEntity.ok(
                reportService.getPendingReports()
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(
            @PathVariable Long id,
            HttpServletRequest request) {

        reportService.deleteReport(id);

        return ResponseEntity.ok(
                "Report deleted successfully."
        );
    }

    private String getToken(HttpServletRequest request) {

        String header = request.getHeader("Authorization");

        if (header == null || !header.startsWith("Bearer ")) {
            throw new RuntimeException(
                    "Missing or invalid Authorization header"
            );
        }

        return header.substring(7);
    }
}