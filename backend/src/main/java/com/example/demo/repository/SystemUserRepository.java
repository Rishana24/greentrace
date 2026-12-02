package com.example.demo.repository;

import com.example.demo.model.SystemUser;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SystemUserRepository extends JpaRepository<SystemUser, Long> {
   Optional<SystemUser> findByEmail(String email);
}
