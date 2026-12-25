package com.lnt.employee.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
@Entity @Table(name="attendance",uniqueConstraints=@UniqueConstraint(columnNames={"employee_id","attendance_date"}))
public class Attendance {
@Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="attendance_id") private Long attendanceId;
@NotNull @ManyToOne @JoinColumn(name="employee_id",nullable=false) private Employee employee;
@NotNull @Column(name="attendance_date",nullable=false) private LocalDate attendanceDate;
@Column(name="check_in") private LocalTime checkIn; @Column(name="check_out") private LocalTime checkOut;
@NotBlank @Column(name="attendance_status",nullable=false) private String attendanceStatus; private String remarks;
public Long getAttendanceId(){return attendanceId;} public void setAttendanceId(Long v){attendanceId=v;}
public Employee getEmployee(){return employee;} public void setEmployee(Employee v){employee=v;}
public LocalDate getAttendanceDate(){return attendanceDate;} public void setAttendanceDate(LocalDate v){attendanceDate=v;}
public LocalTime getCheckIn(){return checkIn;} public void setCheckIn(LocalTime v){checkIn=v;}
public LocalTime getCheckOut(){return checkOut;} public void setCheckOut(LocalTime v){checkOut=v;}
public String getAttendanceStatus(){return attendanceStatus;} public void setAttendanceStatus(String v){attendanceStatus=v;}
public String getRemarks(){return remarks;} public void setRemarks(String v){remarks=v;}
}