// package com.example.demo.service;

// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.model.EmissionFactor;
// import com.example.demo.repository.EmissionFactorRepository;
// import java.util.Optional;
// import org.springframework.data.domain.Page;
// import org.springframework.data.domain.Pageable;
// import org.springframework.stereotype.Service;

// @Service
// public class FactorService {
//    private final EmissionFactorRepository factorRepository;

//    public FactorService(EmissionFactorRepository factorRepository) {
//       this.factorRepository = factorRepository;
//    }

//    public Page<EmissionFactor> getFactors(String category, Pageable pageable) {
//       return category != null && !category.isBlank() ? this.factorRepository.findByCategory(category, pageable) : this.factorRepository.findAll(pageable);
//    }

//    public Optional<EmissionFactor> getFactorById(Long id) {
//       return this.factorRepository.findById(id);
//    }

//    public EmissionFactor createFactor(EmissionFactor factor) {
//       return this.saveFactor(factor);
//    }

//    public EmissionFactor saveFactor(EmissionFactor factor) {
//       return this.factorRepository.save(factor);
//    }

//    public EmissionFactor updateFactor(Long id, EmissionFactor updatedFactor) {
//       EmissionFactor factor = this.factorRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Emission factor not found"));
//       factor.setCategory(updatedFactor.getCategory());
//       factor.setActivityType(updatedFactor.getActivityType());
//       factor.setUnit(updatedFactor.getUnit());
//       factor.setKgCo2PerUnit(updatedFactor.getKgCo2PerUnit());
//       factor.setEffectiveYear(updatedFactor.getEffectiveYear());
//       return this.saveFactor(factor);
//    }

//    public void deleteFactor(Long id) {
//       EmissionFactor factor = this.factorRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Emission factor not found"));
//       this.factorRepository.delete(factor);
//    }
// }

package com.example.demo.service;

import com.example.demo.exception.BusinessValidationException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.model.EmissionFactor;
import com.example.demo.repository.CarbonActivityRepository;
import com.example.demo.repository.EmissionFactorRepository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class FactorService {

    private final EmissionFactorRepository factorRepository;
    private final CarbonActivityRepository carbonActivityRepository;

    public FactorService(
            EmissionFactorRepository factorRepository,
            CarbonActivityRepository carbonActivityRepository) {

        this.factorRepository = factorRepository;
        this.carbonActivityRepository = carbonActivityRepository;
    }

    public Page<EmissionFactor> getFactors(
            String category,
            Pageable pageable) {

        return category != null && !category.isBlank()
                ? factorRepository.findByCategory(category, pageable)
                : factorRepository.findAll(pageable);
    }

    public Optional<EmissionFactor> getFactorById(Long id) {
        return factorRepository.findById(id);
    }

    public EmissionFactor createFactor(EmissionFactor factor) {
        return saveFactor(factor);
    }

    public EmissionFactor saveFactor(EmissionFactor factor) {
        return factorRepository.save(factor);
    }

    public EmissionFactor updateFactor(
            Long id,
            EmissionFactor updatedFactor) {

        EmissionFactor factor = factorRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Emission factor not found"));

        factor.setCategory(updatedFactor.getCategory());
        factor.setActivityType(updatedFactor.getActivityType());
        factor.setUnit(updatedFactor.getUnit());
        factor.setKgCo2PerUnit(updatedFactor.getKgCo2PerUnit());
        factor.setEffectiveYear(updatedFactor.getEffectiveYear());

        return saveFactor(factor);
    }

    public void deleteFactor(Long id) {

        EmissionFactor factor = factorRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Emission factor not found"));

        if (carbonActivityRepository.existsByFactorId(id)) {
            throw new BusinessValidationException(
                    "Cannot delete emission factor because it is being used by a carbon activity.");
        }

        factorRepository.delete(factor);
    }
}