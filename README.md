# Employee Leave and Attendance Administration System

## Project Overview

PeopleDesk is an Employee Leave and Attendance Management System developed to simplify HR operations by managing employee records, departments, leave types, leave requests and attendance records.

The application provides a centralized interface for managing employee information, recording attendance and reviewing leave requests.

## Technology Stack

- **Frontend:** Angular 19, TypeScript
- **Backend:** Java 21, Spring Boot 3.4.12
- **Database:** MySQL 8
- **API:** Spring Boot REST APIs
- **Development Tools:** Visual Studio Code, MySQL Workbench, Git and GitHub

## Main Features

- Dashboard displaying employee, department, leave and attendance counts.
- Department management.
- Employee management and employee status updates.
- Leave type management.
- Leave request creation and management.
- Approve and reject pending leave requests.
- Attendance record creation and management.
- MySQL database integration.

## Project Structure

- `frontend/` – Angular application.
- `backend/` – Spring Boot application and REST API.
- `database/` – SQL schema and sample data.
- `documentation/` – Project implementation notes.

## Database

The project uses MySQL with the database name `employee_management`.

The application contains five main tables:

1. departments
2. employees
3. leave_types
4. leave_requests
5. attendance

## Running the Project

### Backend

1. Configure MySQL and create the `employee_management` database.
2. Set your MySQL password as an environment variable in PowerShell:

   `$env:DB_PASSWORD="your_mysql_password"`

3. Open the backend folder:

   `cd backend`

4. Start the Spring Boot application:

   `mvn spring-boot:run`

Backend API: `http://localhost:8080/api`

### Frontend

1. Open a second terminal.
2. Navigate to the frontend folder:

   `cd frontend`

3. Install dependencies:

   `npm install`

4. Start the Angular application:

   `npm start`

Frontend URL: `http://localhost:4200`

## GitHub Repository

[Employee Leave and Attendance Management System](https://github.com/vedikahm02/Employee-Leave-Attendance-System)

## Conclusion

PeopleDesk provides a simple web-based solution for employee leave and attendance administration using Angular, Spring Boot and MySQL.
