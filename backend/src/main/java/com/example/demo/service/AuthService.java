

package com.example.demo.service;

import com.example.demo.dto.AuthRequestDTO;
import com.example.demo.dto.AuthResponseDTO;
import com.example.demo.dto.RegisterDTO;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.exception.UnauthorizedException;
import com.example.demo.model.Organization;
import com.example.demo.model.SystemUser;
import com.example.demo.repository.OrganizationRepository;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.security.JwtUtil;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final SystemUserRepository userRepository;
    private final OrganizationRepository organizationRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(
            SystemUserRepository userRepository,
            OrganizationRepository organizationRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil) {

        this.userRepository = userRepository;
        this.organizationRepository = organizationRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponseDTO login(AuthRequestDTO authDto) {

        SystemUser user = userRepository.findByEmail(authDto.getEmail())
                .orElseThrow(() ->
                        new UnauthorizedException("Invalid credentials"));

        if (!passwordEncoder.matches(
                authDto.getPassword(),
                user.getPassword())) {

            throw new UnauthorizedException("Invalid credentials");
        }

        UserDetails userDetails = User
                .withUsername(user.getEmail())
                .password(user.getPassword())
                .authorities(user.getRole())
                .build();

        String token = jwtUtil.generateToken(
                userDetails,
                user.getOrganization().getId());

        AuthResponseDTO response = new AuthResponseDTO();

        response.setToken(token);
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setOrgId(user.getOrganization().getId());

        return response;
    }

    public AuthResponseDTO register(RegisterDTO registerDto) {

        // Check duplicate email
        if (userRepository.findByEmail(registerDto.getEmail()).isPresent()) {
            throw new BusinessValidationException(
                    "Email already exists");
        }
                        // Create new organization
        Organization organization = organizationRepository
        .findByName(registerDto.getOrgName())
        .orElseGet(() -> {
            Organization newOrganization = new Organization();

            newOrganization.setName(registerDto.getOrgName());
            newOrganization.setEmployeeCount(0);
            newOrganization.setIndustrySector("Not Specified");
            newOrganization.setRegion("Not Specified");

            return organizationRepository.save(newOrganization);
        });
       
        SystemUser user = new SystemUser();

        user.setEmail(registerDto.getEmail());

        user.setPassword(
                passwordEncoder.encode(registerDto.getPassword()));

        String selectedRole = registerDto.getRole();

        if (selectedRole == null || selectedRole.isBlank()) {
            selectedRole = "ROLE_ORG_USER";
        }

        if (!selectedRole.equals("ROLE_ORG_USER")
                && !selectedRole.equals("ROLE_ENVIRONMENTAL_AUDITOR")
                && !selectedRole.equals("ROLE_SYSTEM_GOVERNOR")) {

            throw new BusinessValidationException(
                    "Invalid role selected");
        }

        user.setRole(selectedRole);

        user.setOrganization(organization);

        userRepository.save(user);

        UserDetails userDetails = User
                .withUsername(user.getEmail())
                .password(user.getPassword())
                .authorities(user.getRole())
                .build();

        String token = jwtUtil.generateToken(
                userDetails,
                organization.getId());

        // Return user information
        AuthResponseDTO response = new AuthResponseDTO();

        response.setToken(token);
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setOrgId(organization.getId());

        return response;
    }
}
