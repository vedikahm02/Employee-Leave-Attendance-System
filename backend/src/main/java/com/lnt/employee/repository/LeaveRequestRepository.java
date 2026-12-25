package com.lnt.employee.repository;
import com.lnt.employee.entity.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;
public interface LeaveRequestRepository extends JpaRepository<LeaveRequest,Long> {}
