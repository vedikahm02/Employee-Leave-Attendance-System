# Employee Leave and Attendance Administration System

Original starter project based on the L&T assignment screenshots.

## Stack
Angular 19 + TypeScript | Java 21 + Spring Boot 3.4 | MySQL 8

## Prerequisites
Install JDK 21, Node.js 20.19+ or 22.12+, npm, MySQL Server 8.x and Angular CLI:
`npm install -g @angular/cli`

## Database
In MySQL Workbench, run `database/schema.sql`, then `database/sample-data.sql`.
Database name: `employee_management`.

## Run backend
Set your MySQL password as an environment variable; do not put credentials in GitHub.
Windows PowerShell:
```powershell
$env:DB_PASSWORD="your_mysql_password"
cd backend
mvn spring-boot:run
```
Backend: http://localhost:8080/api/health

## Run frontend
In a second terminal:
```bash
cd frontend
npm install
npm start
```
Frontend: http://localhost:4200

## REST resources
`/api/departments`, `/api/employees`, `/api/leave-types`,
`/api/leave-requests`, `/api/attendance`.
Each resource has GET collection, GET by ID, POST, PUT and DELETE.
Employee DELETE deactivates the employee; leave-request DELETE cancels the request.

## Important
This is an original starter foundation, not a finished submission. Complete and test
leave-overlap validation, date/day calculations, approval/rejection actions, attendance
validation, DTOs, service layer, monthly reports, Postman tests, ER diagram, eight screenshots
and the final report before submitting. Do not claim untested features are complete.
Never commit passwords, tokens or personal data.
