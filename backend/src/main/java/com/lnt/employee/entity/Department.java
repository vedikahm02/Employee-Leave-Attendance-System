package com.lnt.employee.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
@Entity @Table(name="departments")
public class Department {
@Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="department_id") private Long departmentId;
@NotBlank @Column(name="department_code",unique=true,nullable=false) private String departmentCode;
@NotBlank @Column(name="department_name",nullable=false) private String departmentName;
private String location; private boolean active=true;
public Long getDepartmentId(){return departmentId;} public void setDepartmentId(Long v){departmentId=v;}
public String getDepartmentCode(){return departmentCode;} public void setDepartmentCode(String v){departmentCode=v;}
public String getDepartmentName(){return departmentName;} public void setDepartmentName(String v){departmentName=v;}
public String getLocation(){return location;} public void setLocation(String v){location=v;}
public boolean isActive(){return active;} public void setActive(boolean v){active=v;}
}