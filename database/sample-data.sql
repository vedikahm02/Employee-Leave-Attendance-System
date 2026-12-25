USE employee_management;
INSERT INTO departments VALUES
(1,'ENG','Engineering','Bengaluru',TRUE),(2,'HR','Human Resources','Bengaluru',TRUE),
(3,'FIN','Finance','Bengaluru',TRUE);
INSERT INTO employees VALUES
(1,'EMP001','Aarav','Sharma','aarav.sharma@example.com','9000000001','Software Engineer','2025-06-01',1,'ACTIVE'),
(2,'EMP002','Diya','Rao','diya.rao@example.com','9000000002','HR Executive','2025-07-15',2,'ACTIVE'),
(3,'EMP003','Kabir','Nair','kabir.nair@example.com','9000000003','Accountant','2025-08-10',3,'ACTIVE');
INSERT INTO leave_types VALUES
(1,'CL','Casual Leave',12,'Personal matters',TRUE),
(2,'SL','Sick Leave',10,'Health-related leave',TRUE),
(3,'EL','Earned Leave',15,'Planned leave',TRUE);
INSERT INTO leave_requests VALUES
(1,1,1,'2026-12-28','2026-12-29',2,'Personal work','PENDING',NULL,NULL,NULL);
INSERT INTO attendance VALUES
(1,1,'2026-12-23','09:05:00','17:45:00','PRESENT','Sample attendance'),
(2,2,'2026-12-23','09:00:00','17:30:00','PRESENT','Sample attendance'),
(3,3,'2026-12-23',NULL,NULL,'ABSENT','Sample attendance');
