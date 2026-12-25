package com.lnt.employee.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
@Entity @Table(name="employees")
public class Employee {
@Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="employee_id") private Long employeeId;
@NotBlank @Column(name="employee_code",unique=true,nullable=false) private String employeeCode;
@NotBlank @Column(name="first_name",nullable=false) private String firstName;
@NotBlank @Column(name="last_name",nullable=false) private String lastName;
@Email @NotBlank @Column(nullable=false,unique=true) private String email;
private String phone; private String designation;
@NotNull @Column(name="joining_date",nullable=false) private LocalDate joiningDate;
@NotNull @ManyToOne @JoinColumn(name="department_id",nullable=false) private Department department;
@NotBlank private String status="ACTIVE";
public Long getEmployeeId(){return employeeId;} public void setEmployeeId(Long v){employeeId=v;}
public String getEmployeeCode(){return employeeCode;} public void setEmployeeCode(String v){employeeCode=v;}
public String getFirstName(){return firstName;} public void setFirstName(String v){firstName=v;}
public String getLastName(){return lastName;} public void setLastName(String v){lastName=v;}
public String getEmail(){return email;} public void setEmail(String v){email=v;}
public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
public String getDesignation(){return designation;} public void setDesignation(String v){designation=v;}
public LocalDate getJoiningDate(){return joiningDate;} public void setJoiningDate(LocalDate v){joiningDate=v;}
public Department getDepartment(){return department;} public void setDepartment(Department v){department=v;}
public String getStatus(){return status;} public void setStatus(String v){status=v;}
}