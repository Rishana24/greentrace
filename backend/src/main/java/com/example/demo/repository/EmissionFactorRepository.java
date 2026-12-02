package com.example.demo.repository;

import com.example.demo.model.EmissionFactor;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmissionFactorRepository extends JpaRepository<EmissionFactor, Long> {
   Page<EmissionFactor> findByCategory(String category, Pageable pageable);

   Optional<EmissionFactor> findByActivityType(String activityType);
}
