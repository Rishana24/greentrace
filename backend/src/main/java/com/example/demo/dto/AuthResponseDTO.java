// package com.example.demo.dto;

// public class AuthResponseDTO {
//    private String token;
//    private String email;
//    private String role;
//    private Long orgId;

//    public String getToken() {
//       return this.token;
//    }

//    public void setToken(String token) {
//       this.token = token;
//    }

//    public String getEmail() {
//       return this.email;
//    }

//    public void setEmail(String email) {
//       this.email = email;
//    }

//    public String getRole() {
//       return this.role;
//    }

//    public void setRole(String role) {
//       this.role = role;
//    }

//    public Long getOrgId() {
//       return this.orgId;
//    }

//    public void setOrgId(Long orgId) {
//       this.orgId = orgId;
//    }

//    public AuthResponseDTO(String token, String email, String role, Long orgId) {
//       this.token = token;
//       this.email = email;
//       this.role = role;
//       this.orgId = orgId;
//    }

//    public AuthResponseDTO() {
//    }
// }

package com.example.demo.dto;

public class AuthResponseDTO {

    private String token;

    private String email;

    private String role;

    private Long orgId;

    private String organizationName;


    public String getToken() {
        return this.token;
    }

    public void setToken(String token) {
        this.token = token;
    }


    public String getEmail() {
        return this.email;
    }

    public void setEmail(String email) {
        this.email = email;
    }


    public String getRole() {
        return this.role;
    }

    public void setRole(String role) {
        this.role = role;
    }


    public Long getOrgId() {
        return this.orgId;
    }

    public void setOrgId(Long orgId) {
        this.orgId = orgId;
    }


    public String getOrganizationName() {
        return this.organizationName;
    }

    public void setOrganizationName(String organizationName) {
        this.organizationName = organizationName;
    }


    public AuthResponseDTO(
            String token,
            String email,
            String role,
            Long orgId,
            String organizationName) {

        this.token = token;
        this.email = email;
        this.role = role;
        this.orgId = orgId;
        this.organizationName = organizationName;
    }


    public AuthResponseDTO() {
    }
}