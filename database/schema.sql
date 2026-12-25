CREATE DATABASE IF NOT EXISTS employee_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE employee_management;
CREATE TABLE departments (
 department_id BIGINT PRIMARY KEY AUTO_INCREMENT,
 department_code VARCHAR(20) NOT NULL UNIQUE,
 department_name VARCHAR(100) NOT NULL,
 location VARCHAR(120), active BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE employees (
 employee_id BIGINT PRIMARY KEY AUTO_INCREMENT,
 employee_code VARCHAR(20) NOT NULL UNIQUE,
 first_name VARCHAR(60) NOT NULL, last_name VARCHAR(60) NOT NULL,
 email VARCHAR(150) NOT NULL UNIQUE, phone VARCHAR(20), designation VARCHAR(100),
 joining_date DATE NOT NULL, department_id BIGINT NOT NULL,
 status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
 FOREIGN KEY (department_id) REFERENCES departments(department_id)
);
CREATE TABLE leave_types (
 leave_type_id BIGINT PRIMARY KEY AUTO_INCREMENT,
 leave_code VARCHAR(20) NOT NULL UNIQUE, leave_name VARCHAR(80) NOT NULL,
 annual_quota DECIMAL(6,2) NOT NULL DEFAULT 0, description VARCHAR(255),
 active BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE leave_requests (
 leave_request_id BIGINT PRIMARY KEY AUTO_INCREMENT,
 employee_id BIGINT NOT NULL, leave_type_id BIGINT NOT NULL,
 from_date DATE NOT NULL, to_date DATE NOT NULL, total_days DECIMAL(6,2) NOT NULL,
 reason VARCHAR(500), status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
 reviewed_by VARCHAR(100), reviewed_at DATETIME, reviewer_remarks VARCHAR(500),
 FOREIGN KEY (employee_id) REFERENCES employees(employee_id),
 FOREIGN KEY (leave_type_id) REFERENCES leave_types(leave_type_id),
 CHECK (to_date >= from_date)
);
CREATE TABLE attendance (
 attendance_id BIGINT PRIMARY KEY AUTO_INCREMENT,
 employee_id BIGINT NOT NULL, attendance_date DATE NOT NULL,
 check_in TIME, check_out TIME, attendance_status VARCHAR(20) NOT NULL,
 remarks VARCHAR(255), FOREIGN KEY (employee_id) REFERENCES employees(employee_id),
 UNIQUE KEY uq_employee_attendance_date (employee_id, attendance_date)
);
