package com.lnt.employee.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
@Entity @Table(name="leave_requests")
public class LeaveRequest {
@Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="leave_request_id") private Long leaveRequestId;
@NotNull @ManyToOne @JoinColumn(name="employee_id",nullable=false) private Employee employee;
@NotNull @ManyToOne @JoinColumn(name="leave_type_id",nullable=false) private LeaveType leaveType;
@NotNull @Column(name="from_date",nullable=false) private LocalDate fromDate;
@NotNull @Column(name="to_date",nullable=false) private LocalDate toDate;
@NotNull @Column(name="total_days",nullable=false) private BigDecimal totalDays;
private String reason; @NotBlank private String status="PENDING";
@Column(name="reviewed_by") private String reviewedBy; @Column(name="reviewed_at") private LocalDateTime reviewedAt;
@Column(name="reviewer_remarks") private String reviewerRemarks;
public Long getLeaveRequestId(){return leaveRequestId;} public void setLeaveRequestId(Long v){leaveRequestId=v;}
public Employee getEmployee(){return employee;} public void setEmployee(Employee v){employee=v;}
public LeaveType getLeaveType(){return leaveType;} public void setLeaveType(LeaveType v){leaveType=v;}
public LocalDate getFromDate(){return fromDate;} public void setFromDate(LocalDate v){fromDate=v;}
public LocalDate getToDate(){return toDate;} public void setToDate(LocalDate v){toDate=v;}
public BigDecimal getTotalDays(){return totalDays;} public void setTotalDays(BigDecimal v){totalDays=v;}
public String getReason(){return reason;} public void setReason(String v){reason=v;}
public String getStatus(){return status;} public void setStatus(String v){status=v;}
public String getReviewedBy(){return reviewedBy;} public void setReviewedBy(String v){reviewedBy=v;}
public LocalDateTime getReviewedAt(){return reviewedAt;} public void setReviewedAt(LocalDateTime v){reviewedAt=v;}
public String getReviewerRemarks(){return reviewerRemarks;} public void setReviewerRemarks(String v){reviewerRemarks=v;}
}