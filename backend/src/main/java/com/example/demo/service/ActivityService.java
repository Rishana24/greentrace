package com.example.demo.service;

import com.example.demo.dto.ActivityRequestDTO;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.model.CarbonActivity;
import com.example.demo.model.EmissionFactor;
import com.example.demo.model.Organization;
import com.example.demo.repository.CarbonActivityRepository;
import com.example.demo.repository.EmissionFactorRepository;
import com.example.demo.repository.OrganizationRepository;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class ActivityService {
   private final CarbonActivityRepository activityRepository;
   private final OrganizationRepository organizationRepository;
   private final EmissionFactorRepository factorRepository;

   public ActivityService(CarbonActivityRepository activityRepository, OrganizationRepository organizationRepository, EmissionFactorRepository factorRepository) {
      this.activityRepository = activityRepository;
      this.organizationRepository = organizationRepository;
      this.factorRepository = factorRepository;
   }

   public Page<CarbonActivity> getActivities(Long orgId, Pageable pageable) {
      return this.activityRepository.findByOrganizationId(orgId, pageable);
   }

   public Optional<CarbonActivity> getActivityById(Long id) {
      return this.activityRepository.findById(id);
   }

   public CarbonActivity logActivity(Long orgId, ActivityRequestDTO dto) {
      Organization organization = (Organization)this.organizationRepository.findById(orgId).orElseThrow(() -> new ResourceNotFoundException("Organization not found"));
      EmissionFactor factor = (EmissionFactor)this.factorRepository.findById(dto.getFactorId()).orElseThrow(() -> new ResourceNotFoundException("Emission factor not found"));
      CarbonActivity activity = new CarbonActivity();
      activity.setOrganization(organization);
      activity.setFactor(factor);
      activity.setQuantity(dto.getQuantity());
      activity.setRecordDate(dto.getRecordDate());
      activity.setNotes(dto.getNotes());
      activity.setCalculatedCo2(dto.getQuantity() * factor.getKgCo2PerUnit());
      return (CarbonActivity)this.activityRepository.save(activity);
   }

   public CarbonActivity updateActivity(Long orgId, Long id, ActivityRequestDTO dto) {
      CarbonActivity activity = (CarbonActivity)this.activityRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Activity not found"));
      if (!activity.getOrganization().getId().equals(orgId)) {
         throw new ResourceNotFoundException("Activity not found");
      } else {
         EmissionFactor factor = (EmissionFactor)this.factorRepository.findById(dto.getFactorId()).orElseThrow(() -> new ResourceNotFoundException("Emission factor not found"));
         activity.setFactor(factor);
         activity.setQuantity(dto.getQuantity());
         activity.setRecordDate(dto.getRecordDate());
         activity.setNotes(dto.getNotes());
         activity.setCalculatedCo2(dto.getQuantity() * factor.getKgCo2PerUnit());
         return (CarbonActivity)this.activityRepository.save(activity);
      }
   }

   public void deleteActivity(Long orgId, Long id) {
      CarbonActivity activity = (CarbonActivity)this.activityRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Activity not found"));
      if (!activity.getOrganization().getId().equals(orgId)) {
         throw new ResourceNotFoundException("Activity not found");
      } else {
         this.activityRepository.delete(activity);
      }
   }
}