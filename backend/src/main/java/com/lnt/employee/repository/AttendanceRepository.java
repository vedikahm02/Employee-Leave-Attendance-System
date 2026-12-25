package com.lnt.employee.repository;
import com.lnt.employee.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
public interface AttendanceRepository extends JpaRepository<Attendance,Long> {}
