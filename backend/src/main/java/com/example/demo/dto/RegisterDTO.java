// package com.example.demo.dto;

// public class RegisterDTO {
//    private String email;
//    private String password;
//    private String orgName;

//    public String getEmail() {
//       return this.email;
//    }

//    public void setEmail(String email) {
//       this.email = email;
//    }

//    public String getPassword() {
//       return this.password;
//    }

//    public void setPassword(String password) {
//       this.password = password;
//    }

//    public String getOrgName() {
//       return this.orgName;
//    }

//    public void setOrgName(String orgName) {
//       this.orgName = orgName;
//    }

//    public RegisterDTO(String email, String password, String orgName) {
//       this.email = email;
//       this.password = password;
//       this.orgName = orgName;
//    }

//    public RegisterDTO() {
//    }
// }


package com.example.demo.dto;

public class RegisterDTO {

    private String email;
    private String password;
    private String orgName;
    private String role;

    public RegisterDTO() {
    }

    public RegisterDTO(String email, String password, String orgName, String role) {
        this.email = email;
        this.password = password;
        this.orgName = orgName;
        this.role = role;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getOrgName() {
        return orgName;
    }

    public void setOrgName(String orgName) {
        this.orgName = orgName;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}