// package com.example.demo.repository;

// import com.example.demo.model.CarbonActivity;
// import org.springframework.data.domain.Page;
// import org.springframework.data.domain.Pageable;
// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.stereotype.Repository;

// @Repository
// public interface CarbonActivityRepository extends JpaRepository<CarbonActivity, Long> {
//    Page<CarbonActivity> findByOrganizationId(Long orgId, Pageable pageable);
// }
package com.example.demo.repository;

import com.example.demo.model.CarbonActivity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CarbonActivityRepository extends JpaRepository<CarbonActivity, Long> {

    Page<CarbonActivity> findByOrganizationId(Long orgId, Pageable pageable);

    boolean existsByFactorId(Long factorId);
}