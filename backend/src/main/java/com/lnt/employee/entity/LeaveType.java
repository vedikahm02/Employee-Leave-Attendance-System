package com.lnt.employee.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
@Entity @Table(name="leave_types")
public class LeaveType {
@Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="leave_type_id") private Long leaveTypeId;
@NotBlank @Column(name="leave_code",unique=true,nullable=false) private String leaveCode;
@NotBlank @Column(name="leave_name",nullable=false) private String leaveName;
@NotNull @Column(name="annual_quota",nullable=false) private BigDecimal annualQuota=BigDecimal.ZERO;
private String description; private boolean active=true;
public Long getLeaveTypeId(){return leaveTypeId;} public void setLeaveTypeId(Long v){leaveTypeId=v;}
public String getLeaveCode(){return leaveCode;} public void setLeaveCode(String v){leaveCode=v;}
public String getLeaveName(){return leaveName;} public void setLeaveName(String v){leaveName=v;}
public BigDecimal getAnnualQuota(){return annualQuota;} public void setAnnualQuota(BigDecimal v){annualQuota=v;}
public String getDescription(){return description;} public void setDescription(String v){description=v;}
public boolean isActive(){return active;} public void setActive(boolean v){active=v;}
}