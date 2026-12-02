// package com.example.demo.config;

// import com.example.demo.model.Organization;
// import com.example.demo.model.SystemUser;
// import com.example.demo.repository.OrganizationRepository;
// import com.example.demo.repository.SystemUserRepository;
// import org.springframework.boot.CommandLineRunner;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Component;

// @Component
// public class DataSeeder implements CommandLineRunner {
//    private final SystemUserRepository userRepository;
//    private final OrganizationRepository organizationRepository;
//    private final PasswordEncoder passwordEncoder;

//    public DataSeeder(SystemUserRepository userRepository, OrganizationRepository organizationRepository, PasswordEncoder passwordEncoder) {
//       this.userRepository = userRepository;
//       this.organizationRepository = organizationRepository;
//       this.passwordEncoder = passwordEncoder;
//    }

//    public void run(String... args) {
//       if (this.userRepository.findByEmail("admin@greentrace.com").isEmpty()) {
//          Organization organization = (Organization)this.organizationRepository.findByName("GreenTrace").orElseGet(() -> {
//             Organization org = new Organization();
//             org.setName("GreenTrace");
//             org.setIndustrySector("Environmental");
//             org.setRegion("Global");
//             org.setEmployeeCount(1);
//             return (Organization)this.organizationRepository.save(org);
//          });
//          SystemUser admin = new SystemUser();
//          admin.setEmail("admin@greentrace.com");
//          admin.setPassword(this.passwordEncoder.encode("admin123"));
//          admin.setRole("ROLE_SYSTEM_GOVERNOR");
//          admin.setOrganization(organization);
//          this.userRepository.save(admin);
//       }

//    }
// }

package com.example.demo.config;

import com.example.demo.model.Organization;
import com.example.demo.model.SystemUser;
import com.example.demo.repository.OrganizationRepository;
import com.example.demo.repository.SystemUserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final SystemUserRepository userRepository;
    private final OrganizationRepository organizationRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(
            SystemUserRepository userRepository,
            OrganizationRepository organizationRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.organizationRepository = organizationRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        /*
         * Create GreenTrace organization if it does not exist
         */
        Organization organization =
                organizationRepository.findByName("GreenTrace")
                        .orElseGet(() -> {

                            Organization org = new Organization();

                            org.setName("GreenTrace");
                            org.setIndustrySector("Environmental");
                            org.setRegion("Global");
                            org.setEmployeeCount(1);

                            return organizationRepository.save(org);
                        });

        /*
         * Create Governor
         */
        if (userRepository.findByEmail("admin@greentrace.com").isEmpty()) {

            SystemUser admin = new SystemUser();

            admin.setEmail("admin@greentrace.com");
            admin.setPassword(
                    passwordEncoder.encode("admin123")
            );
            admin.setRole("ROLE_SYSTEM_GOVERNOR");
            admin.setOrganization(organization);

            userRepository.save(admin);
        }

        /*
         * Create Environmental Auditor
         */
        if (userRepository.findByEmail("auditor@greentrace.com").isEmpty()) {

            SystemUser auditor = new SystemUser();

            auditor.setEmail("auditor@greentrace.com");
            auditor.setPassword(
                    passwordEncoder.encode("auditor123")
            );
            auditor.setRole("ROLE_ENVIRONMENTAL_AUDITOR");
            auditor.setOrganization(organization);

            userRepository.save(auditor);
        }
    }
}