package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springdoc.core.annotations.ParameterObject;

import com.example.demo.dto.ActivityRequestDTO;
import com.example.demo.model.CarbonActivity;
import com.example.demo.security.JwtUtil;
import com.example.demo.service.ActivityService;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/activities")
public class ActivityController {

    private ActivityService activityService;
    private JwtUtil jwtUtil;

    public ActivityController() {
    }

    @Autowired
    public ActivityController(ActivityService activityService,
                              JwtUtil jwtUtil) {
        this.activityService = activityService;
        this.jwtUtil = jwtUtil;
    }

    @GetMapping
    public ResponseEntity<Page<CarbonActivity>> getAll(
            @ParameterObject Pageable pageable,
            HttpServletRequest request) {

        String authHeader = request.getHeader("Authorization");
        String token = authHeader.substring(7);
        Long orgId = jwtUtil.extractOrgId(token);

        return ResponseEntity.ok(activityService.getActivities(orgId, pageable));
    }
        @PostMapping
        public ResponseEntity<CarbonActivity> create(
                @RequestBody ActivityRequestDTO dto,
                HttpServletRequest request) {

            String token = request.getHeader("Authorization").substring(7);
            Long orgId = jwtUtil.extractOrgId(token);

            return ResponseEntity.ok(
                    activityService.logActivity(orgId, dto));
        }

    @PutMapping("/{id}")
    public ResponseEntity<CarbonActivity> update(
            @PathVariable Long id,
            @RequestBody ActivityRequestDTO dto,
            HttpServletRequest request) {

        String token = request.getHeader("Authorization").substring(7);
        Long orgId = jwtUtil.extractOrgId(token);

        return ResponseEntity.ok(
                activityService.updateActivity(orgId, id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(
            @PathVariable Long id,
            HttpServletRequest request) {

        String token = request.getHeader("Authorization").substring(7);
        Long orgId = jwtUtil.extractOrgId(token);

        activityService.deleteActivity(orgId, id);

        return ResponseEntity.ok("Activity deleted successfully");
    }
}